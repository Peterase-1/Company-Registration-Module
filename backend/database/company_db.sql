-- Company Registration Module Database Schema
-- PostgreSQL 15

-- Create database (run this separately)
-- CREATE DATABASE company_registration;

-- Connect to the database
-- \c company_registration;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    signup_type VARCHAR(1) NOT NULL DEFAULT 'e',
    gender CHAR(1) NOT NULL CHECK (gender IN ('m', 'f', 'o')),
    mobile_no VARCHAR(20) NOT NULL UNIQUE,
    is_mobile_verified BOOLEAN DEFAULT FALSE,
    is_email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create company_profile table
CREATE TABLE IF NOT EXISTS company_profile (
    id SERIAL PRIMARY KEY,
    owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name TEXT NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(50) NOT NULL,
    state VARCHAR(50) NOT NULL,
    country VARCHAR(50) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    website TEXT,
    logo_url TEXT,
    banner_url TEXT,
    industry TEXT NOT NULL,
    founded_date DATE,
    description TEXT,
    social_links JSONB,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_mobile ON users(mobile_no);
CREATE INDEX IF NOT EXISTS idx_company_owner ON company_profile(owner_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_company_profile_updated_at 
    BEFORE UPDATE ON company_profile 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for testing
INSERT INTO users (email, password, full_name, signup_type, gender, mobile_no, is_mobile_verified, is_email_verified) 
VALUES 
    ('test@example.com', '$2b$10$example_hash', 'Test User', 'e', 'm', '+1234567890', true, true),
    ('admin@company.com', '$2b$10$example_hash', 'Admin User', 'e', 'f', '+0987654321', true, true)
ON CONFLICT (email) DO NOTHING;

-- Insert sample company profile
INSERT INTO company_profile (owner_id, company_name, address, city, state, country, postal_code, website, industry, founded_date, description, social_links)
VALUES 
    (1, 'Test Company', '123 Test Street', 'Test City', 'Test State', 'Test Country', '12345', 'https://testcompany.com', 'Technology', '2020-01-01', 'A test company for development', '{"linkedin": "https://linkedin.com/company/test", "twitter": "https://twitter.com/testcompany"}')
ON CONFLICT DO NOTHING;

-- Create views for easier querying
CREATE OR REPLACE VIEW user_company_view AS
SELECT 
    u.id as user_id,
    u.email,
    u.full_name,
    u.gender,
    u.mobile_no,
    u.is_mobile_verified,
    u.is_email_verified,
    u.created_at as user_created_at,
    c.id as company_id,
    c.company_name,
    c.address,
    c.city,
    c.state,
    c.country,
    c.postal_code,
    c.website,
    c.logo_url,
    c.banner_url,
    c.industry,
    c.founded_date,
    c.description,
    c.social_links,
    c.created_at as company_created_at
FROM users u
LEFT JOIN company_profile c ON u.id = c.owner_id;

-- Grant permissions (adjust as needed for your setup)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_app_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_app_user;




