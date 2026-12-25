
import re
import uuid
from flask import Blueprint, request, jsonify, session
from db_config import get_db_connection
from routes.auth import login_required

payment_bp = Blueprint("payment", __name__)

def generate_unique_slug(company_name, cursor):
    base_slug = re.sub(r"[^a-z0-9]+", "-", company_name.lower()).strip("-")
    slug = base_slug
    count = 2

    while True:
        cursor.execute("SELECT id FROM business_profiles WHERE slug = %s", (slug,))
        if not cursor.fetchone():
            return slug
        slug = f"{base_slug}-{count}"
        count += 1

@payment_bp.route("/checkout", methods=["POST"])
@login_required
def create_checkout():
    data = request.get_json(silent=True) or {}
    template_id = data.get("template_id")

    if not template_id:
        return jsonify({"message": "Template ID is required"}), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("SELECT id, company_name FROM business_profiles WHERE user_id = %s", (session["user_id"],))
        business = cursor.fetchone()

        if not business:
            return jsonify({"message": "Please save your business details first"}), 404

        cursor.execute("SELECT id, tier_name, price FROM templates WHERE id = %s", (template_id,))
        template = cursor.fetchone()

        if not template:
            return jsonify({"message": "Invalid template selected"}), 404

        cursor.execute("INSERT INTO orders_payments (user_id, website_id, template_id, amount, payment_status, transaction_ref) VALUES (%s, %s, %s, %s, %s, %s)", (session["user_id"], business["id"], template["id"], template["price"], "pending", None))
        order_id = cursor.lastrowid
        connection.commit()

        return jsonify({"message": "Checkout created successfully", "order_id": order_id, "template": template, "amount": float(template["price"]), "payment_status": "pending", "test_mode": True}), 201

    except Exception:
        if connection:
            connection.rollback()
        return jsonify({"message": "Unable to create checkout"}), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()

@payment_bp.route("/verify", methods=["POST"])
@login_required
def verify_payment():
    data = request.get_json(silent=True) or {}
    order_id = data.get("order_id")
    payment_success = data.get("payment_success")

    if not order_id or not isinstance(payment_success, bool):
        return jsonify({"message": "Order ID and payment result are required"}), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("SELECT id, website_id, payment_status FROM orders_payments WHERE id = %s AND user_id = %s", (order_id, session["user_id"]))
        order = cursor.fetchone()

        if not order:
            return jsonify({"message": "Payment order not found"}), 404

        if order["payment_status"] != "pending":
            return jsonify({"message": "This payment order has already been processed"}), 409

        if not payment_success:
            cursor.execute("UPDATE orders_payments SET payment_status = %s WHERE id = %s", ("failed", order_id))
            connection.commit()
            return jsonify({"message": "Payment failed"}), 400

        cursor.execute("SELECT company_name, slug FROM business_profiles WHERE id = %s AND user_id = %s", (order["website_id"], session["user_id"]))
        business = cursor.fetchone()

        if not business:
            return jsonify({"message": "Business profile not found"}), 404

        slug = business["slug"] or generate_unique_slug(business["company_name"], cursor)
        transaction_ref = "TEST-" + uuid.uuid4().hex[:12].upper()

        cursor.execute("UPDATE orders_payments SET payment_status = %s, transaction_ref = %s WHERE id = %s", ("paid", transaction_ref, order_id))
        cursor.execute("UPDATE business_profiles SET slug = %s, is_published = TRUE WHERE id = %s AND user_id = %s", (slug, order["website_id"], session["user_id"]))
        connection.commit()

        return jsonify({"message": "Payment successful. Website published!", "payment_status": "paid", "transaction_ref": transaction_ref, "slug": slug, "website_url": f"/site/{slug}"}), 200

    except Exception:
        if connection:
            connection.rollback()
        return jsonify({"message": "Unable to verify payment"}), 500

    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()
