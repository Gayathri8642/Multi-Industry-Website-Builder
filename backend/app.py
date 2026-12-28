import os
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))

from routes.auth import auth_bp
from routes.business import business_bp
from routes.public import public_bp
from routes.payment import payment_bp
from routes.razorpay_payment import razorpay_payment_bp
from routes.media import media_bp
from routes.themes import themes_bp

app = Flask(__name__)

# Secret key
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY")

# Cross-origin session cookie configuration
app.config["SESSION_COOKIE_NAME"] = "mihwb_session"
app.config["SESSION_COOKIE_SECURE"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "None"
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_PATH"] = "/"

# Persistent session
app.config["SESSION_PERMANENT"] = True
# Image upload folder
app.config["UPLOAD_FOLDER"] = os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")
os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)



# CORS configuration
import re

allowed_origins = [
    "https://multi-industry-website-builder-2gpm.vercel.app",
    "http://localhost:5173",
    re.compile(r"https://multi-industry-website-builder-.*\.vercel\.app")
]

CORS(
    app,
    resources={r"/api/*": {"origins": allowed_origins}},
    supports_credentials=True
)


# Register API routes
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(business_bp, url_prefix="/api/business")
app.register_blueprint(public_bp, url_prefix="/api/public")
app.register_blueprint(payment_bp, url_prefix="/api/payment")
app.register_blueprint(razorpay_payment_bp, url_prefix="/api/razorpay")
app.register_blueprint(media_bp, url_prefix="/api/media")
app.register_blueprint(themes_bp, url_prefix="/api/themes")
# Home route
@app.route("/")
def home():
    return jsonify({"message": "Multi-Industry Website Builder Backend is running!"})

# Serve uploaded images
@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
