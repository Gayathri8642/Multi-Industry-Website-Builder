
from flask import Blueprint, jsonify
from db_config import get_db_connection
from routes.auth import login_required

themes_bp = Blueprint("themes", __name__)


@themes_bp.route("/<industry>", methods=["GET"])
@login_required
def get_industry_theme(industry):

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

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
            (industry,)
        )

        theme = cursor.fetchone()

        if not theme:
            return jsonify({
                "message": "Industry theme not found"
            }), 404

        return jsonify({
            "theme": theme
        }), 200

    except Exception as error:
        print("Get industry theme error:", error)

        return jsonify({
            "message": "Unable to fetch industry theme"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()
