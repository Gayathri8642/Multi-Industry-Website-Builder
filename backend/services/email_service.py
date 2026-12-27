import json
import os
import urllib.error
import urllib.request


def send_mail(to, body, subject):
    api_key = os.getenv("BREVO_API_KEY")
    sender = os.getenv("BREVO_SENDER_EMAIL")

    if not api_key or not sender:
        raise ValueError("Set BREVO_API_KEY and BREVO_SENDER_EMAIL.")

    payload = {
        "sender": {"email": sender, "name": "Website Builder"},
        "to": [{"email": to}],
        "subject": subject,
        "textContent": body,
    }

    req = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=20) as response:
            print("Brevo email sent:", response.read().decode())
    except urllib.error.HTTPError as e:
        print("Brevo error:", e.code, e.read().decode())
        raise