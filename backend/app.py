
import os

from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load environment variables
load_dotenv(os.path.join(BASE_DIR, ".env"))

# Import database connection
from db_config import get_db_connection

# Import blueprints
from routes.auth import auth_bp
from routes.business import business_bp
from routes.public import public_bp
from routes.payment import payment_bp
from routes.razorpay_payment import razorpay_payment_bp
from routes.media import media_bp
from routes.themes import themes_bp
from routes.notifications import notifications_bp


# Initialize Flask application
app = Flask(__name__)

# Flask secret key
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY")

if not app.config["SECRET_KEY"]:
    raise RuntimeError(
        "SECRET_KEY is missing from environment variables."
    )


# Image upload configuration
app.config["UPLOAD_FOLDER"] = os.path.join(
    BASE_DIR, "uploads"
)

os.makedirs(
    app.config["UPLOAD_FOLDER"],
    exist_ok=True
)


# Session cookie configuration
app.config["SESSION_COOKIE_SECURE"] = (
    os.getenv("COOKIE_SECURE", "False").lower() == "true"
)

app.config["SESSION_COOKIE_SAMESITE"] = os.getenv(
    "COOKIE_SAMESITE", "Lax"
)


# CORS configuration
frontend_url = os.getenv(
    "FRONTEND_URL",
    "https://multi-industry-website-builder.vercel.app"
)

allowed_origins = [
    frontend_url.rstrip("/"),
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

CORS(
    app,
    origins=allowed_origins,
    supports_credentials=True,
    methods=[
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],
    allow_headers=[
        "Content-Type",
        "Authorization"
    ]
)


# Register API blueprints
app.register_blueprint(
    auth_bp,
    url_prefix="/api/auth"
)

app.register_blueprint(
    business_bp,
    url_prefix="/api/business"
)

app.register_blueprint(
    public_bp,
    url_prefix="/api/public"
)

app.register_blueprint(
    payment_bp,
    url_prefix="/api/payment"
)

app.register_blueprint(
    razorpay_payment_bp,
    url_prefix="/api/razorpay"
)

app.register_blueprint(
    media_bp,
    url_prefix="/api/media"
)

app.register_blueprint(
    themes_bp,
    url_prefix="/api/themes"
)

app.register_blueprint(
    notifications_bp,
    url_prefix="/api/notifications"
)


# Home route
@app.route("/")
def home():
    return jsonify({
        "message": (
            "Multi-Industry Website Builder Backend "
            "is running!"
        )
    }), 200


# Database health-check route
@app.route("/health/db")
def database_health():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT 1")
        cursor.fetchone()

        return jsonify({
            "status": "success",
            "message": "Database connection successful."
        }), 200

    except Exception:
        app.logger.exception(
            "Database health check failed"
        )

        return jsonify({
            "status": "error",
            "message": (
                "Database connection failed. "
                "Check backend logs."
            )
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# Serve uploaded images
@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(
        app.config["UPLOAD_FOLDER"],
        filename
    )


# Run application locally
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=os.getenv("FLASK_DEBUG", "false").lower() == "true"
    )
