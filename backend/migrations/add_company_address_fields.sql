-- Migration to add missing address fields to company_profile table
-- Run this SQL script to add the missing columns

ALTER TABLE company_profile 
ADD COLUMN IF NOT EXISTS city VARCHAR(50),
ADD COLUMN IF NOT EXISTS state VARCHAR(50),
ADD COLUMN IF NOT EXISTS country VARCHAR(50),
ADD COLUMN IF NOT EXISTS postal_code VARCHAR(20),
ADD COLUMN IF NOT EXISTS phone_number VARCHAR(20),
ADD COLUMN IF NOT EXISTS email VARCHAR(100);

-- Add comments to document the new columns
COMMENT ON COLUMN company_profile.city IS 'City where the company is located';
COMMENT ON COLUMN company_profile.state IS 'State or province where the company is located';
COMMENT ON COLUMN company_profile.country IS 'Country where the company is located';
COMMENT ON COLUMN company_profile.postal_code IS 'Postal or ZIP code';
COMMENT ON COLUMN company_profile.phone_number IS 'Company phone number';
COMMENT ON COLUMN company_profile.email IS 'Company email address';


