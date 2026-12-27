
import os
import uuid

from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename

from routes.auth import login_required

media_bp = Blueprint("media", __name__)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}


def save_image(file):
    if not file or not file.filename:
        raise ValueError("No image selected")

    filename = secure_filename(file.filename)

    if "." not in filename:
        raise ValueError("Invalid image filename")

    extension = filename.rsplit(".", 1)[1].lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError("Only PNG, JPG, JPEG and WEBP images are allowed")

    unique_filename = f"{uuid.uuid4().hex}.{extension}"

    upload_folder = current_app.config["UPLOAD_FOLDER"]
    os.makedirs(upload_folder, exist_ok=True)

    file.save(os.path.join(upload_folder, unique_filename))

    return f"/uploads/{unique_filename}"


@media_bp.route("/upload", methods=["POST"])
@login_required
def upload_image():
    try:
        file = (
            request.files.get("file")
            or request.files.get("image")
        )

        image_url = save_image(file)

        return jsonify({
            "message": "Image uploaded successfully",
            "url": image_url,
            "image_url": image_url
        }), 201

    except ValueError as error:
        return jsonify({"message": str(error)}), 400

    except Exception as error:
        print("Image upload error:", error)
        return jsonify({"message": "Unable to upload image"}), 500


@media_bp.route("/upload-multiple", methods=["POST"])
@login_required
def upload_multiple_images():
    try:
        files = (
            request.files.getlist("files")
            or request.files.getlist("images")
        )

        if not files:
            return jsonify({"message": "No images selected"}), 400

        image_urls = []

        for file in files:
            if file and file.filename:
                image_urls.append(save_image(file))

        if not image_urls:
            return jsonify({"message": "No valid images selected"}), 400

        return jsonify({
            "message": "Images uploaded successfully",
            "urls": image_urls,
            "image_urls": image_urls
        }), 201

    except ValueError as error:
        return jsonify({"message": str(error)}), 400

    except Exception as error:
        print("Multiple image upload error:", error)
        return jsonify({"message": "Unable to upload images"}), 500
