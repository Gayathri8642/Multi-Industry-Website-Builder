
from flask import Blueprint, jsonify, session
from db_config import get_db_connection
from routes.auth import login_required


notifications_bp = Blueprint("notifications", __name__)


# --------------------------------------------------
# GET ALL NOTIFICATIONS FOR LOGGED-IN USER
# --------------------------------------------------

@notifications_bp.route("/", methods=["GET"], strict_slashes=False)
@login_required
def get_notifications():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        user_id = session["user_id"]

        cursor.execute(
            """
            SELECT
                id,
                user_id,
                title,
                message,
                category,
                is_read,
                created_at
            FROM notifications
            WHERE user_id = %s
            ORDER BY created_at DESC
            """,
            (user_id,)
        )

        notifications = cursor.fetchall()

        return jsonify({
            "message": "Notifications fetched successfully",
            "notifications": notifications
        }), 200

    except Exception as error:
        print("Get notifications error:", repr(error))

        return jsonify({
            "message": "Unable to fetch notifications"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# GET UNREAD NOTIFICATION COUNT
# --------------------------------------------------

@notifications_bp.route(
    "/unread-count",
    methods=["GET"]
)
@login_required
def get_unread_notification_count():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        user_id = session["user_id"]

        cursor.execute(
            """
            SELECT COUNT(*) AS unread_count
            FROM notifications
            WHERE user_id = %s
            AND is_read = FALSE
            """,
            (user_id,)
        )

        result = cursor.fetchone()

        return jsonify({
            "message": "Unread notification count fetched successfully",
            "unread_count": result["unread_count"]
        }), 200

    except Exception as error:
        print("Get unread notification count error:", repr(error))

        return jsonify({
            "message": "Unable to fetch unread notification count"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# MARK ONE NOTIFICATION AS READ
# --------------------------------------------------

@notifications_bp.route(
    "/<int:notification_id>/read",
    methods=["PATCH"]
)
@login_required
def mark_notification_as_read(notification_id):

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        user_id = session["user_id"]

        cursor.execute(
            """
            UPDATE notifications
            SET is_read = TRUE
            WHERE id = %s AND user_id = %s
            """,
            (notification_id, user_id)
        )

        if cursor.rowcount == 0:
            connection.rollback()

            return jsonify({
                "message": "Notification not found"
            }), 404

        connection.commit()

        return jsonify({
            "message": "Notification marked as read"
        }), 200

    except Exception as error:
        if connection:
            connection.rollback()

        print("Mark notification read error:", repr(error))

        return jsonify({
            "message": "Unable to update notification"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# MARK ALL NOTIFICATIONS AS READ
# --------------------------------------------------

@notifications_bp.route(
    "/read-all",
    methods=["PATCH"]
)
@login_required
def mark_all_notifications_as_read():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        user_id = session["user_id"]

        cursor.execute(
            """
            UPDATE notifications
            SET is_read = TRUE
            WHERE user_id = %s AND is_read = FALSE
            """,
            (user_id,)
        )

        connection.commit()

        return jsonify({
            "message": "All notifications marked as read"
        }), 200

    except Exception as error:
        if connection:
            connection.rollback()

        print("Mark all notifications read error:", repr(error))

        return jsonify({
            "message": "Unable to update notifications"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# DELETE ONE NOTIFICATION
# --------------------------------------------------

@notifications_bp.route(
    "/<int:notification_id>",
    methods=["DELETE"]
)
@login_required
def delete_notification(notification_id):

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        user_id = session["user_id"]

        cursor.execute(
            """
            DELETE FROM notifications
            WHERE id = %s AND user_id = %s
            """,
            (notification_id, user_id)
        )

        if cursor.rowcount == 0:
            connection.rollback()

            return jsonify({
                "message": "Notification not found"
            }), 404

        connection.commit()

        return jsonify({
            "message": "Notification deleted successfully"
        }), 200

    except Exception as error:
        if connection:
            connection.rollback()

        print("Delete notification error:", repr(error))

        return jsonify({
            "message": "Unable to delete notification"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# --------------------------------------------------
# DELETE ALL NOTIFICATIONS FOR LOGGED-IN USER
# --------------------------------------------------

@notifications_bp.route(
    "/",
    methods=["DELETE"],
    strict_slashes=False
)
@login_required
def delete_all_notifications():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        user_id = session["user_id"]

        cursor.execute(
            """
            DELETE FROM notifications
            WHERE user_id = %s
            """,
            (user_id,)
        )

        connection.commit()

        return jsonify({
            "message": "All notifications deleted successfully"
        }), 200

    except Exception as error:
        if connection:
            connection.rollback()

        print("Delete all notifications error:", repr(error))

        return jsonify({
            "message": "Unable to delete notifications"
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()
