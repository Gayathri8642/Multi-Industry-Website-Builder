
from flask import Blueprint, request, jsonify, current_app, session
from db_config import get_db_connection
from services.email_service import send_mail
from functools import wraps
from datetime import datetime, timedelta
import bcrypt
import secrets
import hashlib


auth_bp = Blueprint("auth", __name__)


# ============================================
# AUTHENTICATION MIDDLEWARE
# ============================================

def login_required(route_function):
    @wraps(route_function)
    def decorated_function(*args, **kwargs):

        if "user_id" not in session:
            return jsonify({
                "message": "Please log in first"
            }), 401

        return route_function(*args, **kwargs)

    return decorated_function


# ============================================
# OTP HELPERS
# ============================================

def generate_otp():
    return str(secrets.randbelow(900000) + 100000)


def hash_otp(otp):
    return hashlib.sha256(
        otp.encode("utf-8")
    ).hexdigest()


# ============================================
# REQUEST REGISTRATION OTP
# ============================================

@auth_bp.route("/register/request-otp", methods=["POST"])
def request_registration_otp():

    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:
        return jsonify({
            "message": "All fields are required"
        }), 400

    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({
            "message": "Enter a valid email address"
        }), 400

    if len(password) < 8:
        return jsonify({
            "message": "Password must contain at least 8 characters"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute(
            "SELECT id FROM users WHERE email = %s",
            (email,)
        )

        if cursor.fetchone():
            return jsonify({
                "message": "Email already registered"
            }), 409

        otp = generate_otp()

        password_hash = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")

        otp_hash = hash_otp(otp)

        expires_at = datetime.utcnow() + timedelta(minutes=5)

        cursor.execute(
            """
            INSERT INTO registration_otps
            (name, email, password_hash, otp_hash, expires_at, attempts)
            VALUES (%s, %s, %s, %s, %s, 0)

            ON DUPLICATE KEY UPDATE
                name = VALUES(name),
                password_hash = VALUES(password_hash),
                otp_hash = VALUES(otp_hash),
                expires_at = VALUES(expires_at),
                attempts = 0,
                created_at = CURRENT_TIMESTAMP
            """,
            (name, email, password_hash, otp_hash, expires_at)
        )

        connection.commit()

        try:
            send_mail(
                email,
                f"""
Hello {name},

Your registration OTP is: {otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.

Regards,
Multi-Industry Website Builder Team
""",
                "Registration OTP Verification"
            )

        except Exception:

            cursor.execute(
                "DELETE FROM registration_otps WHERE email = %s",
                (email,)
            )

            connection.commit()

            current_app.logger.exception(
                "OTP email sending failed"
            )

            return jsonify({
                "message": "Unable to send OTP. Please check email configuration and try again."
            }), 500

        return jsonify({
            "message": "OTP sent successfully to your email"
        }), 200

    except Exception:

        if connection:
            connection.rollback()

        current_app.logger.exception(
            "OTP request failed"
        )

        return jsonify({
            "message": "Unable to request OTP. Please try again."
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ============================================
# VERIFY REGISTRATION OTP
# ============================================

@auth_bp.route("/register/verify-otp", methods=["POST"])
def verify_registration_otp():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    otp = str(data.get("otp", "")).strip()

    if not email or not otp:
        return jsonify({
            "message": "Email and OTP are required"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT *
            FROM registration_otps
            WHERE email = %s
            """,
            (email,)
        )

        registration = cursor.fetchone()

        if not registration:
            return jsonify({
                "message": "OTP not found. Please request a new OTP."
            }), 404

        if registration["expires_at"] <= datetime.utcnow():

            cursor.execute(
                "DELETE FROM registration_otps WHERE email = %s",
                (email,)
            )

            connection.commit()

            return jsonify({
                "message": "OTP expired. Please request a new OTP."
            }), 400

        if registration["attempts"] >= 5:

            cursor.execute(
                "DELETE FROM registration_otps WHERE email = %s",
                (email,)
            )

            connection.commit()

            return jsonify({
                "message": "Too many incorrect attempts. Please request a new OTP."
            }), 429

        if hash_otp(otp) != registration["otp_hash"]:

            cursor.execute(
                """
                UPDATE registration_otps
                SET attempts = attempts + 1
                WHERE email = %s
                """,
                (email,)
            )

            connection.commit()

            return jsonify({
                "message": "Incorrect OTP"
            }), 400

        cursor.execute(
            """
            INSERT INTO users (name, email, password_hash)
            VALUES (%s, %s, %s)
            """,
            (
                registration["name"],
                registration["email"],
                registration["password_hash"]
            )
        )

        cursor.execute(
            "DELETE FROM registration_otps WHERE email = %s",
            (email,)
        )

        connection.commit()

        return jsonify({
            "message": "Email verified and registration successful"
        }), 201

    except Exception:

        if connection:
            connection.rollback()

        current_app.logger.exception(
            "OTP verification failed"
        )

        return jsonify({
            "message": "Verification failed. Please try again."
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ============================================
# RESEND REGISTRATION OTP
# ============================================

@auth_bp.route("/register/resend-otp", methods=["POST"])
def resend_registration_otp():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()

    if not email:
        return jsonify({
            "message": "Email is required"
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT *
            FROM registration_otps
            WHERE email = %s
            """,
            (email,)
        )

        registration = cursor.fetchone()

        if not registration:
            return jsonify({
                "message": "Registration request not found. Please register again."
            }), 404

        otp = generate_otp()
        otp_hash = hash_otp(otp)

        expires_at = datetime.utcnow() + timedelta(minutes=5)

        cursor.execute(
            """
            UPDATE registration_otps
            SET otp_hash = %s,
                expires_at = %s,
                attempts = 0,
                created_at = CURRENT_TIMESTAMP
            WHERE email = %s
            """,
            (otp_hash, expires_at, email)
        )

        connection.commit()

        try:
            send_mail(
                email,
                f"""
Hello {registration['name']},

Your new registration OTP is: {otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.

Regards,
Multi-Industry Website Builder Team
""",
                "Your New Registration OTP"
            )

        except Exception:

            current_app.logger.exception(
                "Resend OTP email failed"
            )

            return jsonify({
                "message": "Unable to resend OTP. Please try again."
            }), 500

        return jsonify({
            "message": "A new OTP has been sent to your email"
        }), 200

    except Exception:

        if connection:
            connection.rollback()

        current_app.logger.exception(
            "Resend OTP failed"
        )

        return jsonify({
            "message": "Unable to resend OTP. Please try again."
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ============================================
# LOGIN
# ============================================

@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "")
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    email = email.strip().lower()

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT id, name, email, password_hash
            FROM users
            WHERE email = %s
            """,
            (email,)
        )

        user = cursor.fetchone()

        if not user:
            return jsonify({
                "message": "Invalid email or password"
            }), 401

        password_matches = bcrypt.checkpw(
            password.encode("utf-8"),
            user["password_hash"].encode("utf-8")
        )

        if not password_matches:
            return jsonify({
                "message": "Invalid email or password"
            }), 401

        # Clear previous session
        session.clear()

        # Store authenticated user
        session["user_id"] = int(user["id"])

        # Set persistent session
        session.permanent = True

        # Ensure session is marked modified
        session.modified = True

        current_app.logger.info(
            "Login successful. Session modified."
        )

        return jsonify({
            "message": "Login successful",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"]
            }
        }), 200

    except Exception:

        if connection:
            connection.rollback()

        current_app.logger.exception(
            "Login failed"
        )

        return jsonify({
            "message": "Login failed. Please try again."
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()


# ============================================
# LOGOUT
# ============================================

@auth_bp.route("/logout", methods=["POST"])
def logout():

    session.clear()

    return jsonify({
        "message": "Logout successful"
    }), 200


# ============================================
# CURRENT USER
# ============================================

@auth_bp.route("/me", methods=["GET"])
def get_current_user():

    user_id = session.get("user_id")

    if not user_id:
        return jsonify({
            "message": "Please log in first"
        }), 401

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute(
            """
            SELECT id, name, email
            FROM users
            WHERE id = %s
            """,
            (user_id,)
        )

        user = cursor.fetchone()

        if not user:

            session.clear()

            return jsonify({
                "message": "User not found"
            }), 404

        return jsonify({
            "user": user
        }), 200

    except Exception:

        current_app.logger.exception(
            "Current user lookup failed"
        )

        return jsonify({
            "message": "Unable to retrieve user details"
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()
