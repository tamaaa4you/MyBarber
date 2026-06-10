-- Fix bookings table structure
-- Add missing service_ids column if not exists

USE mybarber_db;

-- Check and add service_ids column
ALTER TABLE bookings 
ADD COLUMN IF NOT EXISTS service_ids TEXT COMMENT 'Comma-separated service IDs';

-- Verify table structure
DESCRIBE bookings;

SELECT 'Bookings table fixed successfully!' as message;
