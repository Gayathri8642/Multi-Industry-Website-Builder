
CREATE DATABASE IF NOT EXISTS website_builder;
USE website_builder;

-- 1. Users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Business Profiles
CREATE TABLE IF NOT EXISTS business_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    company_name VARCHAR(150) NOT NULL,
    slug VARCHAR(200) UNIQUE,
    tagline VARCHAR(255),
    industry VARCHAR(100) NOT NULL,
    about_company TEXT,
    logo_url TEXT,
    founder_photo_url TEXT,
    founder_bio TEXT,
    total_projects INT DEFAULT 0,
    total_clients INT DEFAULT 0,
    phone VARCHAR(20),
    email VARCHAR(150),
    address TEXT,
    google_map_url TEXT,
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 3. Website Templates
CREATE TABLE IF NOT EXISTS templates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tier_name VARCHAR(50) UNIQUE NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    included_features JSON
);

-- 4. Industry Themes
CREATE TABLE IF NOT EXISTS industry_themes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    industry_key VARCHAR(100) UNIQUE NOT NULL,
    primary_color VARCHAR(20),
    secondary_color VARCHAR(20),
    accent_color VARCHAR(20),
    banner_image_url TEXT,
    font_style VARCHAR(100),
    icon_style VARCHAR(100)
);

-- 5. Services
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    website_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    FOREIGN KEY (website_id)
        REFERENCES business_profiles(id)
        ON DELETE CASCADE
);

-- 6. Gallery Images
CREATE TABLE IF NOT EXISTS gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    website_id INT NOT NULL,
    image_url TEXT NOT NULL,
    caption VARCHAR(255),
    FOREIGN KEY (website_id)
        REFERENCES business_profiles(id)
        ON DELETE CASCADE
);

-- 7. Portfolio / Projects
CREATE TABLE IF NOT EXISTS portfolio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    website_id INT NOT NULL,
    project_title VARCHAR(150) NOT NULL,
    project_description TEXT,
    image_url TEXT,
    FOREIGN KEY (website_id)
        REFERENCES business_profiles(id)
        ON DELETE CASCADE
);

-- 8. Customer Reviews
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    website_id INT NOT NULL,
    reviewer_name VARCHAR(100),
    review_text TEXT NOT NULL,
    rating TINYINT,
    FOREIGN KEY (website_id)
        REFERENCES business_profiles(id)
        ON DELETE CASCADE
);

-- 9. Social Media Links
CREATE TABLE IF NOT EXISTS social_links (
    id INT AUTO_INCREMENT PRIMARY KEY,
    website_id INT NOT NULL,
    platform VARCHAR(50) NOT NULL,
    url TEXT NOT NULL,
    FOREIGN KEY (website_id)
        REFERENCES business_profiles(id)
        ON DELETE CASCADE
);

-- 10. Orders and Payments
CREATE TABLE IF NOT EXISTS orders_payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    website_id INT NOT NULL,
    template_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_status VARCHAR(30) DEFAULT 'pending',
    transaction_ref VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (website_id) REFERENCES business_profiles(id),
    FOREIGN KEY (template_id) REFERENCES templates(id)
);


CREATE TABLE IF NOT EXISTS registration_otps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    otp_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    attempts INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SHOW TABLES;