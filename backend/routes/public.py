
from flask import Blueprint, jsonify
from db_config import get_db_connection

public_bp = Blueprint("public", __name__)


@public_bp.route("/<slug>", methods=["GET"])
def get_public_website(slug):

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Get published business with a successful payment
        cursor.execute(
            """
            SELECT b.*
            FROM business_profiles b
            WHERE b.slug = %s
              AND b.is_published = TRUE
              AND EXISTS (
                  SELECT 1
                  FROM orders_payments o
                  WHERE o.website_id = b.id
                    AND o.payment_status = 'paid'
              )
            """,
            (slug,)
        )

        business = cursor.fetchone()

        if not business:
            cursor.execute(
                """
                SELECT b.*
                FROM business_profiles b
                WHERE b.address = %s
                  AND b.is_published = TRUE
                  AND EXISTS (
                      SELECT 1
                      FROM orders_payments o
                      WHERE o.website_id = b.id
                        AND o.payment_status = 'paid'
                  )
                LIMIT 2
                """,
                (slug,),
            )
            address_matches = cursor.fetchall()
            if len(address_matches) == 1:
                business = address_matches[0]

        if not business:
            return jsonify({
                "message": "Website not found or payment not completed"
            }), 404

        website_id = business["id"]

        # Get the latest successful payment and selected template
        cursor.execute(
            """
            SELECT
                o.id AS order_id,
                o.amount,
                o.transaction_ref,
                t.id AS template_id,
                t.tier_name,
                t.price,
                t.included_features
            FROM orders_payments o
            JOIN templates t ON o.template_id = t.id
            WHERE o.website_id = %s
              AND o.payment_status = 'paid'
            ORDER BY o.id DESC
            LIMIT 1
            """,
            (website_id,)
        )

        template = cursor.fetchone()
        if template:
            template["amount"] = float(template["amount"])
            template["price"] = float(template["price"])

        # Get industry theme
        cursor.execute(
            """
            SELECT
                industry_key,
                primary_color,
                secondary_color,
                accent_color,
                banner_image_url,
                font_style,
                icon_style
            FROM industry_themes
            WHERE LOWER(industry_key) = LOWER(%s)
            """,
            (business["industry"],)
        )

        theme = cursor.fetchone()

        # Get services
        cursor.execute(
            """
            SELECT title, description
            FROM services
            WHERE website_id = %s
            """,
            (website_id,)
        )
        services = cursor.fetchall()

        # Get portfolio projects
        cursor.execute(
            """
            SELECT
                project_title AS title,
                project_description AS description,
                image_url
            FROM portfolio
            WHERE website_id = %s
            """,
            (website_id,)
        )
        projects = cursor.fetchall()

        # Get customer reviews
        cursor.execute(
            """
            SELECT
                reviewer_name AS customerName,
                review_text AS review,
                rating
            FROM reviews
            WHERE website_id = %s
            """,
            (website_id,)
        )
        reviews = cursor.fetchall()

        # Get gallery images
        cursor.execute(
            """
            SELECT image_url
            FROM gallery
            WHERE website_id = %s
            """,
            (website_id,)
        )
        gallery = cursor.fetchall()

        # Get social links
        cursor.execute(
            """
            SELECT platform, url
            FROM social_links
            WHERE website_id = %s
            """,
            (website_id,)
        )

        social_links = {
            item["platform"]: item["url"]
            for item in cursor.fetchall()
        }

        # Keep database fields available while exposing the frontend's camelCase shape.
        business.update(
            {
                "companyName": business["company_name"],
                "companyLogo": business["logo_url"],
                "founderPhoto": business["founder_photo_url"],
                "aboutFounder": business["founder_bio"],
                "aboutCompany": business["about_company"],
                "businessAddress": business["address"],
                "businessEmail": business["email"],
                "googleMapsUrl": business["google_map_url"],
                "services": services,
                "projects": [
                    {
                        "title": item["title"],
                        "description": item["description"],
                        "image": item["image_url"],
                    }
                    for item in projects
                ],
                "reviews": reviews,
                "galleryImages": [item["image_url"] for item in gallery],
                "socialLinks": social_links,
            }
        )

        return jsonify({
            "business": business,
            "template": template,
            "theme": theme
        }), 200

    except Exception as error:
        print("Public website error:", error)

        return jsonify({
            "message": "Unable to load public website"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()
