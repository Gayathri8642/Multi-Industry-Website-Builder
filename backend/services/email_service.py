
import os
import json
import urllib.request
import urllib.error


def send_mail(to, body, subject):
    api_key = os.getenv("RESEND_API_KEY")
    sender_email = os.getenv(
        "RESEND_FROM_EMAIL",
        "onboarding@resend.dev"
    )

    if not api_key:
        raise ValueError("Resend API key is missing.")

    payload = {
        "from": sender_email,
        "to": [to],
        "subject": subject,
        "text": body
    }

    data = json.dumps(payload).encode("utf-8")

    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=data,
       headers={
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "MultiIndustryWebsiteBuilder/1.0"
},
        method="POST"
    )

    try:
        with urllib.request.urlopen(req, timeout=20) as response:
            result = response.read().decode("utf-8")
            print("Resend email sent successfully:", result)

    except urllib.error.HTTPError as e:
        error_body = e.read().decode("utf-8")
        print("Resend email error:", error_body)
        raise

    except Exception as e:
        print("Email sending failed:", str(e))
        raise
