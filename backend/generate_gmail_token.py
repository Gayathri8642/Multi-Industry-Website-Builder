import os
from google_auth_oauthlib.flow import InstalledAppFlow

SCOPES = ["https://www.googleapis.com/auth/gmail.send"]

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

CLIENT_FILE = os.path.join(
    BASE_DIR, "credentials", "credentials.json"
)

TOKEN_FILE = os.path.join(BASE_DIR, "token.json")


def generate_token():
    flow = InstalledAppFlow.from_client_secrets_file(
        CLIENT_FILE,
        SCOPES
    )

    credentials = flow.run_local_server(
        port=0,
        access_type="offline",
        prompt="consent"
    )

    with open(TOKEN_FILE, "w") as token:
        token.write(credentials.to_json())

    print("Gmail authorization successful!")
    print("Token saved to backend/token.json")


if __name__ == "__main__":
    generate_token()
