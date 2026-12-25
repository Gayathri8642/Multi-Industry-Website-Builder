
from db_config import get_connection

def test_crud():
    connection = get_connection()
    cursor = connection.cursor()

    try:
        # CREATE - Insert a test business profile
        cursor.execute("""
            INSERT INTO business_profiles
            (user_id, company_name, industry, tagline, about_company)
            VALUES (1, 'CRUD Test Company', 'IT', 'Test Tagline', 'Testing CRUD operations')
        """)
        connection.commit()

        business_id = cursor.lastrowid
        print("CREATE successful. ID:", business_id)

        # READ - Fetch the inserted profile
        cursor.execute("""
            SELECT id, company_name, industry
            FROM business_profiles
            WHERE id = %s
        """, (business_id,))

        print("READ:", cursor.fetchone())

        # UPDATE - Change company name
        cursor.execute("""
            UPDATE business_profiles
            SET company_name = %s
            WHERE id = %s
        """, ("Updated Test Company", business_id))
        connection.commit()

        print("UPDATE successful")

        # DELETE - Remove test profile
        cursor.execute("""
            DELETE FROM business_profiles
            WHERE id = %s
        """, (business_id,))
        connection.commit()

        print("DELETE successful")

    except Exception as error:
        connection.rollback()
        print("CRUD test failed:", error)

    finally:
        cursor.close()
        connection.close()
        print("Database connection closed.")

if __name__ == "__main__":
    test_crud()
