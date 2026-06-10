-- ===================================================
-- ADMIN DASHBOARD DATABASE MIGRATION
-- Database: mybarber_db
-- DO NOT DROP existing tables, only ALTER them
-- ===================================================

USE mybarber_db;

-- Update tabel users: tambah kolom yang belum ada
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS role ENUM('admin', 'customer') DEFAULT 'customer',
ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive') DEFAULT 'active',
ADD COLUMN IF NOT EXISTS avatar VARCHAR(255) NULL,
ADD COLUMN IF NOT EXISTS phone VARCHAR(20) NULL,
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update tabel barbers
ALTER TABLE barbers
ADD COLUMN IF NOT EXISTS bio TEXT NULL,
ADD COLUMN IF NOT EXISTS image VARCHAR(255) NULL,
ADD COLUMN IF NOT EXISTS status ENUM('active', 'inactive') DEFAULT 'active',
ADD COLUMN IF NOT EXISTS experience_years INT DEFAULT 0,
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update tabel bookings
ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS cancel_reason TEXT NULL,
ADD COLUMN IF NOT EXISTS notes TEXT NULL,
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update tabel orders
ALTER TABLE orders
ADD COLUMN IF NOT EXISTS payment_proof VARCHAR(255) NULL,
ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(100) NULL,
ADD COLUMN IF NOT EXISTS cancel_reason TEXT NULL,
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update tabel order_items (sudah ada quantity, product_id, order_id)
ALTER TABLE order_items
ADD COLUMN IF NOT EXISTS unit_price DECIMAL(10,2) DEFAULT 0,
ADD COLUMN IF NOT EXISTS subtotal DECIMAL(10,2) DEFAULT 0;

-- Update tabel products
ALTER TABLE products
ADD COLUMN IF NOT EXISTS sale_price DECIMAL(10,2) NULL,
ADD COLUMN IF NOT EXISTS is_sale BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Update tabel services
ALTER TABLE services
ADD COLUMN IF NOT EXISTS duration_minutes INT DEFAULT 30,
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE,
ADD COLUMN IF NOT EXISTS image VARCHAR(255) NULL,
ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(booking_date);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_barbers_status ON barbers(status);

-- Ensure admin user exists (password: admin123)
UPDATE users SET role = 'admin', status = 'active' WHERE email = 'admin@mybarber.id';

-- Show migration results
SELECT 'Migration completed successfully!' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_barbers FROM barbers;
SELECT COUNT(*) as total_services FROM services;
SELECT COUNT(*) as total_products FROM products;
SELECT COUNT(*) as total_bookings FROM bookings;
SELECT COUNT(*) as total_orders FROM orders;
