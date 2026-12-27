
import os
import uuid
import json
import re

from flask import Blueprint, jsonify, session, request, current_app
from werkzeug.utils import secure_filename

from db_config import get_db_connection
from routes.auth import login_required


business_bp = Blueprint("business", __name__)


# --------------------------------------------------
# IMAGE UPLOAD HELPER
# --------------------------------------------------

def save_uploaded_file(file):
    if not file or not file.filename:
        return None

    allowed_extensions = {"png", "jpg", "jpeg", "webp"}
    filename = secure_filename(file.filename)

    if "." not in filename:
        raise ValueError("Invalid image filename")

    extension = filename.rsplit(".", 1)[1].lower()

    if extension not in allowed_extensions:
        raise ValueError(
            "Only PNG, JPG, JPEG and WEBP images are allowed"
        )

    unique_filename = f"{uuid.uuid4().hex}.{extension}"
    upload_folder = current_app.config["UPLOAD_FOLDER"]

    file.save(os.path.join(upload_folder, unique_filename))

    return f"/uploads/{unique_filename}"


# --------------------------------------------------
# GENERATE UNIQUE BUSINESS SLUG
# --------------------------------------------------

def generate_unique_slug(company_name, cursor):
    slug = re.sub(
        r"[^a-z0-9]+",
        "-",
        company_name.lower()
    ).strip("-")

    if not slug:
        slug = "business"

    original_slug = slug
    counter = 1

    while True:
        cursor.execute(
            "SELECT id FROM business_profiles WHERE slug = %s",
            (slug,)
        )

        if not cursor.fetchone():
            return slug

        slug = f"{original_slug}-{counter}"
        counter += 1


# --------------------------------------------------
# CREATE NOTIFICATION HELPER
# --------------------------------------------------

def create_business_notification(
    cursor,
    user_id,
    title,
    message
):
    cursor.execute(
        """
        INSERT INTO notifications
        (user_id, title, message, category, is_read)
        VALUES (%s, %s, %s, %s, %s)
        """,
        (
            user_id,
            title,
            message,
            "Business",
            False
        )
    )


# --------------------------------------------------
# GET BUSINESS DETAILS
# --------------------------------------------------

@business_bp.route("/", methods=["GET"], strict_slashes=False)
@login_required
def get_business_details():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        user_id = session["user_id"]

        cursor.execute(
            "SELECT * FROM business_profiles WHERE user_id = %s",
            (user_id,)
        )

        business = cursor.fetchone()

        if not business:
            return jsonify({
                "message": "Business details not found"
            }), 404

        website_id = business["id"]

        # GET SERVICES
        cursor.execute(
            """
            SELECT id, title, description
            FROM services
            WHERE website_id = %s
            """,
            (website_id,)
        )

        services = cursor.fetchall()

        # GET PROJECTS
        cursor.execute(
            """
            SELECT id, project_title, project_description, image_url
            FROM portfolio
            WHERE website_id = %s
            """,
            (website_id,)
        )

        projects = cursor.fetchall()

        # GET REVIEWS
        cursor.execute(
            """
            SELECT id, reviewer_name, review_text, rating
            FROM reviews
            WHERE website_id = %s
            """,
            (website_id,)
        )

        reviews = cursor.fetchall()

        # GET GALLERY
        cursor.execute(
            """
            SELECT id, image_url, caption
            FROM gallery
            WHERE website_id = %s
            """,
            (website_id,)
        )

        gallery = cursor.fetchall()

        # GET SOCIAL LINKS
        cursor.execute(
            """
            SELECT platform, url
            FROM social_links
            WHERE website_id = %s
            """,
            (website_id,)
        )

        social_links = cursor.fetchall()

        social_data = {
            item["platform"]: item["url"]
            for item in social_links
        }

        business_data = {
            "id": business["id"],
            "companyName": business["company_name"],
            "tagline": business["tagline"],
            "industry": business["industry"],
            "aboutCompany": business["about_company"],
            "companyLogo": business["logo_url"],
            "founderPhoto": business["founder_photo_url"],
            "aboutFounder": business["founder_bio"],
            "totalProjects": business["total_projects"],
            "totalClients": business["total_clients"],
            "phone": business["phone"],
            "businessEmail": business["email"],
            "businessAddress": business["address"],
            "googleMapsUrl": business["google_map_url"],

            "services": [
                {
                    "id": item["id"],
                    "title": item["title"],
                    "description": item["description"]
                }
                for item in services
            ],

            "projects": [
                {
                    "id": item["id"],
                    "title": item["project_title"],
                    "description": item["project_description"],
                    "imageUrl": item["image_url"]
                }
                for item in projects
            ],

            "reviews": [
                {
                    "id": item["id"],
                    "customerName": item["reviewer_name"],
                    "review": item["review_text"],
                    "rating": item["rating"]
                }
                for item in reviews
            ],

            "galleryImages": [
                item["image_url"]
                for item in gallery
            ],

            "websiteUrl": social_data.get("website", ""),
            "facebook": social_data.get("facebook", ""),
            "instagram": social_data.get("instagram", ""),
            "linkedin": social_data.get("linkedin", ""),
            "youtube": social_data.get("youtube", "")
        }

        return jsonify({
            "message": "Business details fetched successfully",
            "business": business_data
        }), 200

    except Exception as error:
        print("Get business details error:", error)

        return jsonify({
            "message": "Unable to fetch business details"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# POST BUSINESS DETAILS
# --------------------------------------------------

@business_bp.route("/", methods=["POST"], strict_slashes=False)
@login_required
def create_business_details():

    connection = None
    cursor = None

    try:
        business_json = request.form.get("businessData")

        if not business_json:
            return jsonify({
                "message": "Business data is required"
            }), 400

        business_data = json.loads(business_json)

        company_name = business_data.get(
            "companyName", ""
        ).strip()

        industry = business_data.get(
            "industry", ""
        ).strip()

        if not company_name or not industry:
            return jsonify({
                "message": "Company name and industry are required"
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor()

        user_id = session["user_id"]

        # CHECK EXISTING BUSINESS PROFILE
        cursor.execute(
            "SELECT id FROM business_profiles WHERE user_id = %s",
            (user_id,)
        )

        if cursor.fetchone():
            return jsonify({
                "message": "Business profile already exists. Please update it instead."
            }), 409

        # SAVE LOGO AND FOUNDER PHOTO
        logo_url = save_uploaded_file(
            request.files.get("companyLogo")
        )

        founder_photo_url = save_uploaded_file(
            request.files.get("founderPhoto")
        )

        slug = generate_unique_slug(company_name, cursor)

        total_projects = int(
            business_data.get("totalProjects") or 0
        )

        total_clients = int(
            business_data.get("totalClients") or 0
        )

        # INSERT BUSINESS PROFILE
        cursor.execute(
            """
            INSERT INTO business_profiles (
                user_id,
                company_name,
                slug,
                tagline,
                industry,
                about_company,
                logo_url,
                founder_photo_url,
                founder_bio,
                total_projects,
                total_clients,
                phone,
                email,
                address,
                google_map_url
            )
            VALUES (
                %s, %s, %s, %s, %s,
                %s, %s, %s, %s, %s,
                %s, %s, %s, %s, %s
            )
            """,
            (
                user_id,
                company_name,
                slug,
                business_data.get("tagline"),
                industry,
                business_data.get("aboutCompany"),
                logo_url,
                founder_photo_url,
                business_data.get("aboutFounder"),
                total_projects,
                total_clients,
                business_data.get("phone"),
                business_data.get("businessEmail"),
                business_data.get("businessAddress"),
                business_data.get("googleMapsUrl")
            )
        )

        website_id = cursor.lastrowid

        # SAVE SERVICES
        for service in business_data.get("services") or []:

            title = service.get("title", "").strip()

            if title:
                cursor.execute(
                    """
                    INSERT INTO services
                    (website_id, title, description)
                    VALUES (%s, %s, %s)
                    """,
                    (
                        website_id,
                        title,
                        service.get("description", "")
                    )
                )

        # SAVE PROJECTS
        for index, project in enumerate(
            business_data.get("projects") or []
        ):

            title = project.get("title", "").strip()

            if title:
                image_file = request.files.get(
                    f"projectImage_{index}"
                )

                image_url = (
                    save_uploaded_file(image_file)
                    if image_file
                    else project.get("imageUrl")
                )

                cursor.execute(
                    """
                    INSERT INTO portfolio
                    (
                        website_id,
                        project_title,
                        project_description,
                        image_url
                    )
                    VALUES (%s, %s, %s, %s)
                    """,
                    (
                        website_id,
                        title,
                        project.get("description", ""),
                        image_url
                    )
                )

        # SAVE REVIEWS
        for review in business_data.get("reviews") or []:

            review_text = review.get("review", "").strip()

            if review_text:
                cursor.execute(
                    """
                    INSERT INTO reviews
                    (website_id, reviewer_name, review_text)
                    VALUES (%s, %s, %s)
                    """,
                    (
                        website_id,
                        review.get("customerName", ""),
                        review_text
                    )
                )

        # SAVE SOCIAL LINKS
        social_platforms = {
            "website": business_data.get("websiteUrl"),
            "facebook": business_data.get("facebook"),
            "instagram": business_data.get("instagram"),
            "linkedin": business_data.get("linkedin"),
            "youtube": business_data.get("youtube")
        }

        for platform, url in social_platforms.items():

            if url and url.strip():
                cursor.execute(
                    """
                    INSERT INTO social_links
                    (website_id, platform, url)
                    VALUES (%s, %s, %s)
                    """,
                    (website_id, platform, url.strip())
                )

        # SAVE GALLERY IMAGES
        gallery_images = request.files.getlist("galleryImages")

        for image_file in gallery_images:

            image_url = save_uploaded_file(image_file)

            if image_url:
                cursor.execute(
                    """
                    INSERT INTO gallery
                    (website_id, image_url)
                    VALUES (%s, %s)
                    """,
                    (website_id, image_url)
                )

        # CREATE BUSINESS PROFILE NOTIFICATION
        create_business_notification(
            cursor,
            user_id,
            "Business Profile Created",
            f"Your business profile for {company_name} has been saved successfully."
        )

        # COMMIT BUSINESS AND NOTIFICATION TOGETHER
        connection.commit()

        return jsonify({
            "message": "Business details saved successfully!",
            "business_id": website_id,
            "slug": slug
        }), 201

    except (ValueError, TypeError) as error:

        if connection:
            connection.rollback()

        return jsonify({
            "message": str(error)
        }), 400

    except Exception as error:

        if connection:
            connection.rollback()

        print("Create business details error:", error)

        return jsonify({
            "message": "Unable to save business details"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# PUT BUSINESS DETAILS
# --------------------------------------------------

@business_bp.route("/", methods=["PUT"], strict_slashes=False)
@login_required
def update_business_details():

    connection = None
    cursor = None

    try:
        business_json = request.form.get("businessData")

        if not business_json:
            return jsonify({
                "message": "Business data is required"
            }), 400

        business_data = json.loads(business_json)

        company_name = business_data.get(
            "companyName", ""
        ).strip()

        industry = business_data.get(
            "industry", ""
        ).strip()

        if not company_name or not industry:
            return jsonify({
                "message": "Company name and industry are required"
            }), 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        user_id = session["user_id"]

        cursor.execute(
            """
            SELECT *
            FROM business_profiles
            WHERE user_id = %s
            """,
            (user_id,)
        )

        business = cursor.fetchone()

        if not business:
            return jsonify({
                "message": "Business profile not found"
            }), 404

        website_id = business["id"]

        # KEEP EXISTING IMAGES IF NO NEW IMAGE IS UPLOADED
        logo_url = business["logo_url"]
        founder_photo_url = business["founder_photo_url"]

        if request.files.get("companyLogo"):
            logo_url = save_uploaded_file(
                request.files.get("companyLogo")
            )

        if request.files.get("founderPhoto"):
            founder_photo_url = save_uploaded_file(
                request.files.get("founderPhoto")
            )

        # UPDATE BUSINESS PROFILE
        cursor.execute(
            """
            UPDATE business_profiles
            SET
                company_name = %s,
                tagline = %s,
                industry = %s,
                about_company = %s,
                logo_url = %s,
                founder_photo_url = %s,
                founder_bio = %s,
                total_projects = %s,
                total_clients = %s,
                phone = %s,
                email = %s,
                address = %s,
                google_map_url = %s
            WHERE id = %s AND user_id = %s
            """,
            (
                company_name,
                business_data.get("tagline"),
                industry,
                business_data.get("aboutCompany"),
                logo_url,
                founder_photo_url,
                business_data.get("aboutFounder"),
                int(business_data.get("totalProjects") or 0),
                int(business_data.get("totalClients") or 0),
                business_data.get("phone"),
                business_data.get("businessEmail"),
                business_data.get("businessAddress"),
                business_data.get("googleMapsUrl"),
                website_id,
                user_id
            )
        )

        # UPDATE SERVICES
        cursor.execute(
            "DELETE FROM services WHERE website_id = %s",
            (website_id,)
        )

        for service in business_data.get("services") or []:

            title = service.get("title", "").strip()

            if title:
                cursor.execute(
                    """
                    INSERT INTO services
                    (website_id, title, description)
                    VALUES (%s, %s, %s)
                    """,
                    (
                        website_id,
                        title,
                        service.get("description", "")
                    )
                )

        # UPDATE PORTFOLIO
        cursor.execute(
            "DELETE FROM portfolio WHERE website_id = %s",
            (website_id,)
        )

        for index, project in enumerate(
            business_data.get("projects") or []
        ):

            title = project.get("title", "").strip()

            if title:
                image_file = request.files.get(
                    f"projectImage_{index}"
                )

                image_url = (
                    save_uploaded_file(image_file)
                    if image_file
                    else project.get("imageUrl")
                )

                cursor.execute(
                    """
                    INSERT INTO portfolio
                    (
                        website_id,
                        project_title,
                        project_description,
                        image_url
                    )
                    VALUES (%s, %s, %s, %s)
                    """,
                    (
                        website_id,
                        title,
                        project.get("description", ""),
                        image_url
                    )
                )

        # UPDATE REVIEWS
        cursor.execute(
            "DELETE FROM reviews WHERE website_id = %s",
            (website_id,)
        )

        for review in business_data.get("reviews") or []:

            review_text = review.get("review", "").strip()

            if review_text:
                cursor.execute(
                    """
                    INSERT INTO reviews
                    (website_id, reviewer_name, review_text)
                    VALUES (%s, %s, %s)
                    """,
                    (
                        website_id,
                        review.get("customerName", ""),
                        review_text
                    )
                )

        # UPDATE SOCIAL LINKS
        cursor.execute(
            "DELETE FROM social_links WHERE website_id = %s",
            (website_id,)
        )

        social_platforms = {
            "website": business_data.get("websiteUrl"),
            "facebook": business_data.get("facebook"),
            "instagram": business_data.get("instagram"),
            "linkedin": business_data.get("linkedin"),
            "youtube": business_data.get("youtube")
        }

        for platform, url in social_platforms.items():

            if url and url.strip():
                cursor.execute(
                    """
                    INSERT INTO social_links
                    (website_id, platform, url)
                    VALUES (%s, %s, %s)
                    """,
                    (website_id, platform, url.strip())
                )

        # ADD NEW GALLERY IMAGES
        gallery_images = request.files.getlist("galleryImages")

        for image_file in gallery_images:

            image_url = save_uploaded_file(image_file)

            if image_url:
                cursor.execute(
                    """
                    INSERT INTO gallery
                    (website_id, image_url)
                    VALUES (%s, %s)
                    """,
                    (website_id, image_url)
                )

        # CREATE BUSINESS PROFILE UPDATE NOTIFICATION
        create_business_notification(
            cursor,
            user_id,
            "Business Profile Updated",
            f"Your business profile for {company_name} has been updated successfully."
        )

        # COMMIT BUSINESS AND NOTIFICATION TOGETHER
        connection.commit()

        return jsonify({
            "message": "Business details updated successfully!"
        }), 200

    except (ValueError, TypeError) as error:

        if connection:
            connection.rollback()

        return jsonify({
            "message": str(error)
        }), 400

    except Exception as error:

        if connection:
            connection.rollback()

        print("Update business details error:", error)

        return jsonify({
            "message": "Unable to update business details"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()
