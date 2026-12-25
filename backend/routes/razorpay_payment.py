import os
import secrets
from decimal import Decimal
from io import BytesIO
from xml.sax.saxutils import escape

import razorpay
from flask import Blueprint, current_app, jsonify, request, send_file, session
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from db_config import get_db_connection
from routes.auth import login_required
from routes.payment import generate_unique_slug


razorpay_payment_bp = Blueprint("razorpay_payment", __name__)


@razorpay_payment_bp.route("/status", methods=["GET"])
@login_required
def get_payment_status():
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)
        cursor.execute(
            """
            SELECT id, company_name, slug, industry, total_projects,
                   total_clients, is_published
            FROM business_profiles
            WHERE user_id = %s
            """,
            (session["user_id"],),
        )
        business = cursor.fetchone()

        if not business:
            return jsonify(
                {
                    "business": None,
                    "payment": None,
                    "website": {"is_published": False, "url": None},
                }
            ), 200

        cursor.execute(
            """
            SELECT o.amount, o.created_at, t.tier_name
            FROM orders_payments o
            JOIN templates t ON t.id = o.template_id
            WHERE o.user_id = %s
              AND o.website_id = %s
              AND o.payment_status = 'paid'
            ORDER BY o.id DESC
            LIMIT 1
            """,
            (session["user_id"], business["id"]),
        )
        payment = cursor.fetchone()
        is_published = bool(business["is_published"] and payment)

        return jsonify(
            {
                "business": {
                    "company_name": business["company_name"],
                    "industry": business["industry"],
                    "total_projects": business["total_projects"],
                    "total_clients": business["total_clients"],
                },
                "payment": (
                    {
                        "plan": payment["tier_name"],
                        "amount": float(payment["amount"]),
                        "paid_at": payment["created_at"].isoformat()
                        if payment["created_at"]
                        else None,
                    }
                    if payment
                    else None
                ),
                "website": {
                    "is_published": is_published,
                    "url": (
                        f"/site/{business['slug']}"
                        if is_published and business["slug"]
                        else None
                    ),
                },
            }
        ), 200

    except Exception:
        current_app.logger.exception("Unable to load payment status")
        return jsonify({"message": "Unable to load website status"}), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


def get_razorpay_client():
    key_id = os.getenv("RAZORPAY_KEY_ID")
    key_secret = os.getenv("RAZORPAY_KEY_SECRET")

    if not key_id or not key_secret:
        raise RuntimeError("Razorpay credentials are not configured")

    return razorpay.Client(auth=(key_id, key_secret)), key_id


@razorpay_payment_bp.route("/create-order", methods=["POST"])
@login_required
def create_order():
    data = request.get_json(silent=True) or {}
    tier_name = data.get("tier_name")

    if not isinstance(tier_name, str) or not tier_name.strip():
        return jsonify({"message": "A website plan is required"}), 400

    connection = None
    cursor = None

    try:
        client, key_id = get_razorpay_client()
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            "SELECT id, company_name FROM business_profiles WHERE user_id = %s",
            (session["user_id"],),
        )
        business = cursor.fetchone()

        if not business:
            return jsonify({"message": "Please save your business details first"}), 404

        cursor.execute(
            "SELECT id, tier_name, price FROM templates WHERE LOWER(tier_name) = LOWER(%s)",
            (tier_name.strip(),),
        )
        template = cursor.fetchone()

        if not template:
            return jsonify({"message": "Invalid website plan"}), 404

        amount = int(Decimal(str(template["price"])) * 100)
        if amount <= 0:
            return jsonify({"message": "The selected plan has an invalid price"}), 400

        razorpay_order = client.order.create(
            {
                "amount": amount,
                "currency": "INR",
                "receipt": f"website_{session['user_id']}_{secrets.token_hex(8)}",
                "notes": {
                    "user_id": str(session["user_id"]),
                    "template_id": str(template["id"]),
                },
            }
        )

        cursor.execute(
            """
            INSERT INTO orders_payments
                (user_id, website_id, template_id, amount, payment_status, transaction_ref)
            VALUES (%s, %s, %s, %s, %s, %s)
            """,
            (
                session["user_id"],
                business["id"],
                template["id"],
                template["price"],
                "pending",
                razorpay_order["id"],
            ),
        )
        connection.commit()

        return jsonify(
            {
                "message": "Payment order created",
                "checkout_id": cursor.lastrowid,
                "key_id": key_id,
                "order": {
                    "id": razorpay_order["id"],
                    "amount": razorpay_order["amount"],
                    "currency": razorpay_order["currency"],
                },
                "template": {
                    "tier_name": template["tier_name"],
                    "price": float(template["price"]),
                },
            }
        ), 201

    except RuntimeError:
        if connection:
            connection.rollback()
        current_app.logger.error("Razorpay credentials are not configured")
        return jsonify({"message": "Payment provider is not configured"}), 503

    except Exception:
        if connection:
            connection.rollback()
        current_app.logger.exception("Unable to create Razorpay order")
        return jsonify({"message": "Unable to create payment order"}), 502

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


@razorpay_payment_bp.route("/verify", methods=["POST"])
@login_required
def verify_payment():
    data = request.get_json(silent=True) or {}
    payment_id = data.get("razorpay_payment_id")
    order_id = data.get("razorpay_order_id")
    signature = data.get("razorpay_signature")

    if not all(isinstance(value, str) and value for value in (payment_id, order_id, signature)):
        return jsonify({"message": "Payment verification details are required"}), 400

    connection = None
    cursor = None

    try:
        client, _ = get_razorpay_client()
        client.utility.verify_payment_signature(
            {
                "razorpay_payment_id": payment_id,
                "razorpay_order_id": order_id,
                "razorpay_signature": signature,
            }
        )

        provider_payment = client.payment.fetch(payment_id)
        if (
            provider_payment.get("order_id") != order_id
            or provider_payment.get("status") != "captured"
        ):
            return jsonify({"message": "Payment has not been captured"}), 409

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)
        cursor.execute(
            """
            SELECT id, user_id, website_id, amount, payment_status
            FROM orders_payments
            WHERE transaction_ref = %s
            FOR UPDATE
            """,
            (payment_id,),
        )
        completed_order = cursor.fetchone()
        if completed_order:
            if completed_order["user_id"] != session["user_id"]:
                return jsonify({"message": "Payment order does not belong to this account"}), 403
            return jsonify(
                {
                    "message": "Payment was already verified",
                    "checkout_id": completed_order["id"],
                    "payment_status": completed_order["payment_status"],
                }
            ), 200

        cursor.execute(
            """
            SELECT id, website_id, amount, payment_status
            FROM orders_payments
            WHERE user_id = %s AND transaction_ref = %s
            FOR UPDATE
            """,
            (session["user_id"], order_id),
        )
        order = cursor.fetchone()

        if not order:
            return jsonify({"message": "Payment order not found"}), 404

        expected_amount = int(Decimal(str(order["amount"])) * 100)
        if provider_payment.get("amount") != expected_amount:
            return jsonify({"message": "Payment amount does not match the order"}), 400

        if order["payment_status"] != "pending":
            return jsonify({"message": "This payment order has already been processed"}), 409

        cursor.execute(
            """
            SELECT company_name, slug
            FROM business_profiles
            WHERE id = %s AND user_id = %s
            """,
            (order["website_id"], session["user_id"]),
        )
        business = cursor.fetchone()

        if not business:
            return jsonify({"message": "Business profile not found"}), 404

        slug = business["slug"] or generate_unique_slug(business["company_name"], cursor)
        cursor.execute(
            """
            UPDATE orders_payments
            SET payment_status = %s, transaction_ref = %s
            WHERE id = %s AND payment_status = %s
            """,
            ("paid", payment_id, order["id"], "pending"),
        )
        if cursor.rowcount != 1:
            connection.rollback()
            return jsonify({"message": "Payment order has already been processed"}), 409

        cursor.execute(
            """
            UPDATE business_profiles
            SET slug = %s, is_published = TRUE
            WHERE id = %s AND user_id = %s
            """,
            (slug, order["website_id"], session["user_id"]),
        )
        connection.commit()

        return jsonify(
            {
                "message": "Payment verified and website published",
                "payment_status": "paid",
                "checkout_id": order["id"],
                "transaction_ref": payment_id,
                "slug": slug,
                "website_url": f"/site/{slug}",
            }
        ), 200

    except RuntimeError:
        if connection:
            connection.rollback()
        current_app.logger.error("Razorpay credentials are not configured")
        return jsonify({"message": "Payment provider is not configured"}), 503

    except Exception:
        if connection:
            connection.rollback()
        current_app.logger.exception("Razorpay payment verification failed")
        return jsonify({"message": "Unable to verify payment"}), 400

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


@razorpay_payment_bp.route("/receipt/<int:checkout_id>", methods=["GET"])
@login_required
def download_receipt(checkout_id):
    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)
        cursor.execute(
            """
            SELECT o.id, o.amount, o.transaction_ref, o.created_at,
                   t.tier_name, b.company_name, u.name, u.email
            FROM orders_payments o
            JOIN templates t ON t.id = o.template_id
            JOIN business_profiles b ON b.id = o.website_id
            JOIN users u ON u.id = o.user_id
            WHERE o.id = %s AND o.user_id = %s AND o.payment_status = 'paid'
            """,
            (checkout_id, session["user_id"]),
        )
        payment = cursor.fetchone()

        if not payment:
            return jsonify({"message": "Paid receipt not found"}), 404

        buffer = BytesIO()
        document = SimpleDocTemplate(
            buffer,
            pagesize=A4,
            rightMargin=42,
            leftMargin=42,
            topMargin=42,
            bottomMargin=42,
        )
        styles = getSampleStyleSheet()
        title_style = ParagraphStyle(
            "ReceiptTitle",
            parent=styles["Title"],
            alignment=TA_CENTER,
            textColor=colors.HexColor("#0f766e"),
        )
        elements = [
            Paragraph("Website Builder - Payment Receipt", title_style),
            Spacer(1, 24),
        ]
        rows = [
            ["Receipt", f"WB-{payment['id']}"],
            ["Customer", payment["name"]],
            ["Email", payment["email"]],
            ["Business", payment["company_name"]],
            ["Plan", payment["tier_name"]],
            ["Amount paid", f"INR {Decimal(str(payment['amount'])):,.2f}"],
            ["Payment ID", payment["transaction_ref"]],
            ["Paid on", str(payment["created_at"])],
            ["Status", "Paid"],
        ]
        table = Table(
            [
                [
                    Paragraph(f"<b>{escape(str(label))}</b>", styles["Normal"]),
                    Paragraph(escape(str(value or "N/A")), styles["Normal"]),
                ]
                for label, value in rows
            ],
            colWidths=[135, 360],
        )
        table.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#f0fdfa")),
                    ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("PADDING", (0, 0), (-1, -1), 9),
                ]
            )
        )
        elements.append(table)
        document.build(elements)
        buffer.seek(0)

        return send_file(
            buffer,
            mimetype="application/pdf",
            as_attachment=True,
            download_name=f"website-payment-receipt-{payment['id']}.pdf",
        )

    except Exception:
        current_app.logger.exception("Unable to generate payment receipt")
        return jsonify({"message": "Unable to generate payment receipt"}), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()