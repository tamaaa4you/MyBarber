-- Safe Complete Seed Data for MyBarber Database (MySQL)
-- This approach drops and recreates tables to avoid foreign key issues

USE mybarber_db;

-- ===================================
-- STEP 1: DROP ALL TABLES (in correct order)
-- ===================================
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS barbers;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- ===================================
-- STEP 2: CREATE TABLES
-- ===================================

-- Users Table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar TEXT,
  google_id VARCHAR(255) UNIQUE,
  profile_picture TEXT,
  role ENUM('admin', 'customer', 'barber') DEFAULT 'customer',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Barbers Table
CREATE TABLE barbers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  specialty VARCHAR(255),
  image_url TEXT,
  rating DECIMAL(2,1) DEFAULT 0.0,
  review_count INT DEFAULT 0,
  experience_years INT DEFAULT 0,
  location VARCHAR(100),
  portfolio_images JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_name (name),
  INDEX idx_rating (rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Services Table
CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  duration_minutes INT NOT NULL,
  category VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_price (price)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products Table
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  category VARCHAR(100),
  image_url TEXT,
  stock INT DEFAULT 0,
  rating DECIMAL(2,1) DEFAULT 0.0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_price (price),
  INDEX idx_featured (is_featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bookings Table
CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  barber_id INT NOT NULL,
  service_id INT NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  notes TEXT,
  total_price DECIMAL(10,2),
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (barber_id) REFERENCES barbers(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_barber_id (barber_id),
  INDEX idx_booking_date (booking_date),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders Table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  order_number VARCHAR(50) NOT NULL UNIQUE,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  payment_method VARCHAR(50),
  payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
  shipping_address TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_order_number (order_number),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order Items Table
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_order_id (order_id),
  INDEX idx_product_id (product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ===================================
-- STEP 3: INSERT DATA
-- ===================================

-- Insert Users
INSERT INTO users (name, email, phone, password, avatar, google_id, profile_picture, role, is_active, created_at, updated_at) VALUES
('Admin MyBarber', 'admin@mybarber.id', '08123456789', '$2a$10$VFMwck4r/1JWBNndu1CNA.24NZOhjWU09K4LbC8.OqL6rpQQ.4E72', NULL, NULL, NULL, 'admin', TRUE, NOW(), NOW()),
('John Customer', 'john@example.com', '08111111111', '$2a$10$VFMwck4r/1JWBNndu1CNA.24NZOhjWU09K4LbC8.OqL6rpQQ.4E72', NULL, NULL, NULL, 'customer', TRUE, NOW(), NOW()),
('Jane Customer', 'jane@example.com', '08222222222', '$2a$10$VFMwck4r/1JWBNndu1CNA.24NZOhjWU09K4LbC8.OqL6rpQQ.4E72', NULL, NULL, NULL, 'customer', TRUE, NOW(), NOW());

-- Insert Barbers (8 barbers matching Flutter UI)
INSERT INTO barbers (name, specialty, image_url, rating, review_count, experience_years, location, portfolio_images, is_active) VALUES
('Ryan Adi', 'Senior Master & Creative Director', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 4.9, 240, 8, 'Jakarta Selatan', '["https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400","https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400"]', TRUE),
('Anggiena', 'Senior Specialist', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', 4.7, 180, 5, 'Jakarta Pusat', '["https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400"]', TRUE),
('Dimas Pratama', 'Color Specialist', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', 4.8, 210, 6, 'Jakarta Barat', '["https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400"]', TRUE),
('Budi Santoso', 'Classic Barber Expert', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 4.6, 150, 7, 'Jakarta Timur', '["https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400"]', TRUE),
('Eko Wijaya', 'Modern Style Specialist', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', 4.8, 195, 6, 'Jakarta Selatan', '["https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400"]', TRUE),
('Fajar Ramadhan', 'Beard & Mustache Expert', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', 4.7, 165, 5, 'Jakarta Pusat', '["https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400"]', TRUE),
('Gilang Permana', 'Premium Grooming Specialist', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400', 4.9, 220, 9, 'Jakarta Barat', '["https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400"]', TRUE),
('Hendra Kusuma', 'Traditional Barber Master', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400', 4.5, 135, 10, 'Jakarta Timur', '["https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400"]', TRUE);

-- Insert Services (15 services)
INSERT INTO services (name, description, price, duration_minutes, category, is_active, image_url, created_at, updated_at) VALUES
('Executive Signature Cut', 'Potongan rambut premium dengan konsultasi styling personal', 80000, 45, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Classic Gentleman Cut', 'Potongan klasik untuk tampilan profesional', 65000, 40, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Modern Fade', 'Potongan modern dengan teknik fade bertingkat', 85000, 50, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Kids Haircut', 'Potongan rambut khusus anak-anak', 45000, 30, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Traditional Hot Towel Shave', 'Cukur tradisional dengan hot towel treatment', 60000, 30, 'Shaving', TRUE, 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', NOW(), NOW()),
('Royal Shave Experience', 'Pengalaman cukur premium dengan facial massage', 85000, 45, 'Shaving', TRUE, 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', NOW(), NOW()),
('Beard Sculpting & Lining', 'Penataan dan pembentukan jenggot profesional', 40000, 35, 'Beard', TRUE, 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', NOW(), NOW()),
('Mustache Styling', 'Styling dan grooming kumis profesional', 35000, 25, 'Beard', TRUE, 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', NOW(), NOW()),
('Beard Trim & Shape', 'Trimming dan shaping jenggot basic', 30000, 20, 'Beard', TRUE, 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', NOW(), NOW()),
('Hair Coloring', 'Pewarnaan rambut dengan produk premium', 160000, 90, 'Coloring', TRUE, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400', NOW(), NOW()),
('Highlight & Lowlight', 'Teknik pewarnaan highlight dan lowlight profesional', 195000, 120, 'Coloring', TRUE, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400', NOW(), NOW()),
('Grey Coverage', 'Pewarnaan untuk menutup uban dengan hasil natural', 140000, 75, 'Coloring', TRUE, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400', NOW(), NOW()),
('Hair Treatment & Spa', 'Perawatan rambut lengkap dengan spa', 120000, 60, 'Treatment', TRUE, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400', NOW(), NOW()),
('Scalp Treatment', 'Perawatan kulit kepala untuk kesehatan rambut', 95000, 45, 'Treatment', TRUE, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400', NOW(), NOW()),
('Hair & Scalp Detox', 'Deep cleansing treatment untuk rambut dan kulit kepala', 110000, 50, 'Treatment', TRUE, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400', NOW(), NOW());

-- Insert Products (32 products matching Flutter UI)
INSERT INTO products (name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active) VALUES
-- Pomade (5)
('American Pomade Classic', 'Pomade premium dengan hold kuat dan shine natural', 142000, 180000, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 45, 4.8, TRUE, TRUE),
('Clay Matte Wax', 'Clay wax untuk tampilan natural matte finish', 110000, 135000, 'Pomade', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 38, 4.7, FALSE, TRUE),
('Strong Hold Pomade', 'Pomade dengan hold ekstra kuat', 135000, NULL, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 52, 4.6, FALSE, TRUE),
('Water Based Pomade', 'Water-based pomade mudah diaplikasikan', 125000, 155000, 'Pomade', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 41, 4.8, FALSE, TRUE),
('Fiber Wax Premium', 'Fiber wax dengan tekstur natural', 145000, NULL, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 33, 4.9, FALSE, TRUE),
-- Shave (4)
('Precision Shave Gel', 'Gel cukur dengan formula anti-iritasi', 98000, NULL, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 56, 4.6, FALSE, TRUE),
('Shaving Cream Luxury', 'Krim cukur premium dengan busa lembut', 115000, 140000, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 47, 4.7, FALSE, TRUE),
('After Shave Balm', 'Balm after shave untuk menenangkan kulit', 95000, NULL, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 62, 4.5, FALSE, TRUE),
('Pre-Shave Oil', 'Minyak pre-shave untuk hasil halus', 105000, NULL, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 39, 4.8, FALSE, TRUE),
-- Hair Care (5)
('Revitalizing Hair Tonic', 'Tonik rambut untuk pertumbuhan optimal', 125000, 150000, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 44, 4.7, FALSE, TRUE),
('Anti-Dandruff Shampoo', 'Shampo anti ketombe formula gentle', 89000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 71, 4.6, FALSE, TRUE),
('Hair Growth Serum', 'Serum penumbuh rambut alami', 175000, 210000, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 28, 4.9, TRUE, TRUE),
('Conditioner Premium', 'Kondisioner premium untuk rambut lembut', 95000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 58, 4.5, FALSE, TRUE),
('Hair Mask Treatment', 'Masker rambut intensif', 135000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 35, 4.7, FALSE, TRUE),
-- Beard Care (5)
('Beard Oil Premium', 'Minyak jenggot dengan aroma maskulin', 89000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 66, 4.9, FALSE, TRUE),
('Beard Balm Natural', 'Balm jenggot natural untuk styling', 95000, 120000, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 49, 4.8, FALSE, TRUE),
('Beard Wash Shampoo', 'Shampo khusus jenggot', 75000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 54, 4.6, FALSE, TRUE),
('Beard Growth Oil', 'Minyak pertumbuhan jenggot', 125000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 37, 4.9, FALSE, TRUE),
('Mustache Wax', 'Wax kumis untuk styling sempurna', 65000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 43, 4.5, FALSE, TRUE),
-- Accessories (7)
('Sandalwood Pocket Comb', 'Sisir saku dari kayu sandalwood', 45000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 88, 4.5, FALSE, TRUE),
('Professional Scissors', 'Gunting profesional stainless steel', 185000, 225000, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 24, 4.8, FALSE, TRUE),
('Barber Brush Premium', 'Brush premium untuk grooming', 75000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 52, 4.6, FALSE, TRUE),
('Straight Razor Classic', 'Pisau cukur klasik premium', 295000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 18, 4.9, TRUE, TRUE),
('Grooming Kit Complete', 'Set lengkap grooming tools', 450000, 550000, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 12, 5.0, FALSE, TRUE),
('Travel Grooming Bag', 'Tas grooming untuk traveling', 125000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 35, 4.7, FALSE, TRUE),
('Hair Dryer Professional', 'Hair dryer profesional ionic', 385000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 15, 4.8, FALSE, TRUE),
-- Additional products to reach 32 total (6 more)
('Styling Gel Strong', 'Gel styling dengan hold kuat', 78000, NULL, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 60, 4.5, FALSE, TRUE),
('Hair Spray Medium Hold', 'Hair spray untuk finishing', 92000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 48, 4.6, FALSE, TRUE),
('Beard Conditioner', 'Kondisioner khusus jenggot', 68000, 85000, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 55, 4.7, FALSE, TRUE),
('Shaving Bowl Ceramic', 'Mangkok cukur keramik klasik', 120000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 22, 4.8, FALSE, TRUE),
('Cologne Classic Men', 'Cologne maskulin tahan lama', 165000, 195000, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 30, 4.9, FALSE, TRUE),
('Facial Wash Men', 'Sabun cuci muka untuk pria', 85000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 68, 4.4, FALSE, TRUE);

-- ===================================
-- SUMMARY
-- ===================================
SELECT '✅ Database setup completed!' as Status;
SELECT COUNT(*) as Total_Users FROM users;
SELECT COUNT(*) as Total_Barbers FROM barbers;
SELECT COUNT(*) as Total_Services FROM services;
SELECT COUNT(*) as Total_Products FROM products;
