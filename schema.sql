CREATE DATABASE IF NOT EXISTS civicfix;
USE civicfix;

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('CITIZEN', 'ADMIN') NOT NULL,
    name VARCHAR(255),
    department VARCHAR(255),
    location VARCHAR(255)
);

CREATE TABLE complaints (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    latitude DOUBLE,
    longitude DOUBLE,
    status ENUM('SUBMITTED', 'REVIEWED', 'IN_PROGRESS', 'RESOLVED') DEFAULT 'SUBMITTED',
    report_count INT DEFAULT 1,
    severity ENUM('LOW', 'MEDIUM', 'HIGH') DEFAULT 'MEDIUM',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    eta_date DATE,
    reporter_email VARCHAR(255),
    department VARCHAR(255),
    location VARCHAR(255),
    is_ai_validated BOOLEAN DEFAULT FALSE,
    ai_validation_result TEXT
);

CREATE TABLE updates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    complaint_id BIGINT NOT NULL,
    update_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (complaint_id) REFERENCES complaints(id) ON DELETE CASCADE
);

-- Reset and re-insert admin with more info
DELETE FROM users WHERE email = 'admin@civicfix.gov';
INSERT INTO users (email, password, role, name, department, location) 
VALUES ('admin@civicfix.gov', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.TVu464u', 'ADMIN', 'Head Admin', 'Public Works', 'Central');
