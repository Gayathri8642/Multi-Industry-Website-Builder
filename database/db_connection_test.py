
import mysql.connector
from getpass import getpass

try:
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password=getpass("Enter your MySQL password: "),
        database="website_builder"
    )

    if connection.is_connected():
        print("Successfully connected to MySQL!")

        cursor = connection.cursor()

        cursor.execute("SELECT * FROM templates")
        templates = cursor.fetchall()

        print("\nWebsite Templates:")
        for template in templates:
            print(template)

        cursor.execute("SELECT * FROM industry_themes")
        themes = cursor.fetchall()

        print("\nIndustry Themes:")
        for theme in themes:
            print(theme)

        cursor.close()
        connection.close()
        print("\nDatabase connection closed.")

except mysql.connector.Error as error:
    print("Database connection failed:", error)
