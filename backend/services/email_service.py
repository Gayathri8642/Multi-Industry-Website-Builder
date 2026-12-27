import os
import smtplib
from email.message import EmailMessage


def send_mail(to, body, subject):
    smtp_host = os.getenv("SMTP_HOST", "smtp-relay.brevo.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_email = os.getenv("SMTP_EMAIL")
    smtp_password = os.getenv("SMTP_PASSWORD")

    if not smtp_email or not smtp_password:
        raise ValueError("Brevo SMTP configuration is missing.")

    msg = EmailMessage()
    msg["From"] = smtp_email
    msg["To"] = to
    msg["Subject"] = subject
    msg.set_content(body)

    with smtplib.SMTP(smtp_host, smtp_port, timeout=30) as server:
        server.starttls()
        server.login(smtp_email, smtp_password)
        server.send_message(msg)

    print("Brevo email sent successfully")