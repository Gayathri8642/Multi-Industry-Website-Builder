
USE website_builder;

-- Allow OTP registration before user account is created
ALTER TABLE registration_otps
MODIFY COLUMN user_id INT NULL;

-- Add registration details and OTP verification fields
ALTER TABLE registration_otps
ADD COLUMN name VARCHAR(100) NULL,
ADD COLUMN email VARCHAR(150) NULL,
ADD COLUMN password_hash VARCHAR(255) NULL,
ADD COLUMN otp_hash CHAR(64) NULL,
ADD COLUMN attempts INT DEFAULT 0;

-- Allow new OTP hash-based verification flow
ALTER TABLE registration_otps
MODIFY COLUMN otp VARCHAR(6) NULL;
