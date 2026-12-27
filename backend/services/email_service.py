
import os
import base64
import json

from email.mime.text import MIMEText

from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request
from googleapiclient.discovery import build


BASE_DIR = os.path.dirname(
    os.path.dirname(os.path.abspath(__file__))
)

TOKEN_FILE = os.path.join(
    BASE_DIR,
    "token.json"
)

SCOPES = [
    "https://www.googleapis.com/auth/gmail.send"
]


def send_mail(to, body, subject):

    # Sender email configuration
    sender_email = (
        os.getenv("GMAIL_SENDER_EMAIL")
        or os.getenv("SMTP_EMAIL")
    )

    if not sender_email:
        raise ValueError(
            "Gmail sender email is missing."
        )

    # Load Gmail OAuth credentials
    token_json = os.getenv("GMAIL_TOKEN")

    if token_json:

        # Render environment variable
        try:
            token_data = json.loads(token_json)

            credentials = (
                Credentials.from_authorized_user_info(
                    token_data,
                    SCOPES
                )
            )

        except (json.JSONDecodeError, ValueError) as error:
            raise ValueError(
                "GMAIL_TOKEN contains invalid OAuth JSON."
            ) from error

    elif os.path.exists(TOKEN_FILE):

        # Local development token file
        credentials = (
            Credentials.from_authorized_user_file(
                TOKEN_FILE,
                SCOPES
            )
        )

    else:
        raise FileNotFoundError(
            "Gmail token was not found."
        )

    # Refresh expired credentials
    if credentials.expired and credentials.refresh_token:

        credentials.refresh(Request())

        # Save refreshed token locally only
        if not token_json:
            with open(
                TOKEN_FILE,
                "w",
                encoding="utf-8"
            ) as token:
                token.write(credentials.to_json())

    # Validate credentials
    if not credentials.valid:
        raise ValueError(
            "Gmail authorization is invalid. "
            "Reauthorize Gmail."
        )

    # Initialize Gmail API service
    service = build(
        "gmail",
        "v1",
        credentials=credentials
    )

    # Prepare email
    message = MIMEText(body)

    message["to"] = to
    message["from"] = sender_email
    message["subject"] = subject

    # Encode email message
    encoded_message = base64.urlsafe_b64encode(
        message.as_bytes()
    ).decode("utf-8")

    # Send email using Gmail API
    result = (
        service.users()
        .messages()
        .send(
            userId="me",
            body={
                "raw": encoded_message
            }
        )
        .execute()
    )

    print(
        "Mail sent successfully. Message ID:",
        result["id"]
    )

    return result
