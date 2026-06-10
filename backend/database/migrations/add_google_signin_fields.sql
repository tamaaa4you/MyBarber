-- Migration: Add Google Sign-In fields to users table
-- Date: 2026-05-30
-- Description: Add google_id and profile_picture columns for Google OAuth support

-- Add google_id column (unique identifier from Google)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS google_id VARCHAR(255) UNIQUE;

-- Add profile_picture column (URL to user's profile picture)
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS profile_picture TEXT;

-- Add index for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_google_id ON users(google_id);

-- Show updated table structure
DESCRIBE users;

-- Verification query
SELECT 
    COLUMN_NAME, 
    DATA_TYPE, 
    IS_NULLABLE, 
    COLUMN_KEY
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'users' 
AND TABLE_SCHEMA = 'mybarber_db'
ORDER BY ORDINAL_POSITION;
