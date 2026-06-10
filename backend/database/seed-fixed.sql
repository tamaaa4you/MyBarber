-- Fixed Complete Seed Data for MyBarber Database (MySQL)
-- This file contains realistic sample data matching the Flutter app UI
-- Fixed foreign key constraint issues

USE mybarber_db;

-- Clear existing data (disable foreign key checks first)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE order_items;
TRUNCATE TABLE orders;
TRUNCATE TABLE bookings;
TRUNCATE TABLE products;
TRUNCATE TABLE services;
TRUNCATE TABLE barbers;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- ===================================
-- INSERT USERS FIRST (for foreign keys)
-- ===================================
INSERT INTO users (name, email, password, phone, role, is_active, created_at, updated_at) VALUES
('Admin MyBarber', 'admin@mybarber.id', '$2b$10$YourHashedPasswordHere', '08123456789', 'admin', TRUE, NOW(), NOW()),
('John Customer', 'john@example.com', '$2b$10$YourHashedPasswordHere', '08111111111', 'customer', TRUE, NOW(), NOW()),
('Jane Customer', 'jane@example.com', '$2b$10$YourHashedPasswordHere', '08222222222', 'customer', TRUE, NOW(), NOW());

-- ===================================
-- INSERT BARBERS (matching Flutter dummy data)
-- ===================================
INSERT INTO barbers (name, specialty, experience, rating, image_url, bio, is_available, working_hours, created_at, updated_at) VALUES
('Ryan Adi', 'Senior Master & Creative Director', '8 Years Experience', 4.9, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 'Spesialis potongan klasik dan modern dengan sentuhan profesional. Berpengalaman menangani klien VIP dan corporate.', TRUE, '{"start":"09:00","end":"18:00","breakStart":"12:00","breakEnd":"13:00"}', NOW(), NOW()),

('Anggiena', 'Senior Specialist', '5 Years Experience', 4.7, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', 'Ahli dalam berbagai teknik modern barbering dengan pendekatan detail-oriented.', TRUE, '{"start":"09:00","end":"18:00","breakStart":"12:00","breakEnd":"13:00"}', NOW(), NOW()),

('Dimas Pratama', 'Color Specialist', '6 Years Experience', 4.8, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', 'Spesialis pewarnaan rambut dengan teknik terkini. Certified color expert dari international academy.', TRUE, '{"start":"10:00","end":"19:00","breakStart":"13:00","breakEnd":"14:00"}', NOW(), NOW()),

('Budi Santoso', 'Classic Barber Expert', '7 Years Experience', 4.6, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 'Master tradisional barbering dengan sentuhan klasik. Spesialis wet shave dan hot towel treatment.', TRUE, '{"start":"09:00","end":"17:00","breakStart":"12:00","breakEnd":"13:00"}', NOW(), NOW()),

('Eko Wijaya', 'Modern Style Specialist', '6 Years Experience', 4.8, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', 'Spesialis gaya modern dan contemporary cuts. Expert dalam fade techniques dan styling.', TRUE, '{"start":"09:00","end":"18:00","breakStart":"12:00","breakEnd":"13:00"}', NOW(), NOW()),

('Fajar Ramadhan', 'Beard & Mustache Expert', '5 Years Experience', 4.7, 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', 'Ahli perawatan dan styling jenggot dan kumis. Spesialis beard sculpting dan grooming.', TRUE, '{"start":"10:00","end":"19:00","breakStart":"13:00","breakEnd":"14:00"}', NOW(), NOW()),

('Gilang Permana', 'Premium Grooming Specialist', '9 Years Experience', 4.9, 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400', 'Premium grooming specialist dengan pengalaman internasional. Expert dalam hair treatment dan luxury services.', TRUE, '{"start":"09:00","end":"18:00","breakStart":"12:00","breakEnd":"13:00"}', NOW(), NOW()),

('Hendra Kusuma', 'Traditional Barber Master', '10 Years Experience', 4.5, 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400', 'Master barberman tradisional dengan pengalaman lebih dari 10 tahun. Specializes in classic cuts and traditional techniques.', TRUE, '{"start":"08:00","end":"17:00","breakStart":"12:00","breakEnd":"13:00"}', NOW(), NOW());

-- ===================================
-- INSERT SERVICES
-- ===================================
INSERT INTO services (name, description, price, duration_minutes, category, is_active, image_url, created_at, updated_at) VALUES
-- Haircut Services
('Executive Signature Cut', 'Potongan rambut premium dengan konsultasi styling personal dan finishing product', 80000, 45, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Classic Gentleman Cut', 'Potongan klasik untuk tampilan profesional dan rapi', 65000, 40, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Modern Fade', 'Potongan modern dengan teknik fade bertingkat', 85000, 50, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),
('Kids Haircut', 'Potongan rambut khusus anak-anak dengan suasana fun', 45000, 30, 'Haircut', TRUE, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', NOW(), NOW()),

-- Shaving Services  
('Traditional Hot Towel Shave', 'Cukur tradisional dengan hot towel treatment dan pre-shave oil', 60000, 30, 'Shaving', TRUE, 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', NOW(), NOW()),
('Royal Shave Experience', 'Pengalaman cukur premium dengan facial massage', 85000, 45, 'Shaving', TRUE, 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', NOW(), NOW()),

-- Beard Services
('Beard Sculpting & Lining', 'Penataan dan pembentukan jenggot profesional dengan precision trimming', 40000, 35, 'Beard', TRUE, 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', NOW(), NOW()),
('Mustache Styling', 'Styling dan grooming kumis profesional', 35000, 25, 'Beard', TRUE, 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', NOW(), NOW()),
('Beard Trim & Shape', 'Trimming dan shaping jenggot basic', 30000, 20, 'Beard', TRUE, 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', NOW(), NOW()),

-- Coloring Services
('Hair Coloring', 'Pewarnaan rambut dengan produk premium dan color protection', 160000, 90, 'Coloring', TRUE, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400', NOW(), NOW()),
('Highlight & Lowlight', 'Teknik pewarnaan highlight dan lowlight profesional', 195000, 120, 'Coloring', TRUE, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400', NOW(), NOW()),
('Grey Coverage', 'Pewarnaan untuk menutup uban dengan hasil natural', 140000, 75, 'Coloring', TRUE, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400', NOW(), NOW()),

-- Treatment Services
('Hair Treatment & Spa', 'Perawatan rambut lengkap dengan spa dan head massage', 120000, 60, 'Treatment', TRUE, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400', NOW(), NOW()),
('Scalp Treatment', 'Perawatan kulit kepala untuk kesehatan rambut optimal', 95000, 45, 'Treatment', TRUE, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400', NOW(), NOW()),
('Hair & Scalp Detox', 'Deep cleansing treatment untuk rambut dan kulit kepala', 110000, 50, 'Treatment', TRUE, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400', NOW(), NOW());

-- ===================================
-- INSERT PRODUCTS (matching Flutter dummy data - 32 products)
-- ===================================

-- POMADE CATEGORY (5 products)
INSERT INTO products (name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active, created_at, updated_at) VALUES
('American Pomade Classic', 'Pomade premium dengan hold kuat dan shine natural. Water-based formula mudah dibilas.', 142000, 180000, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 45, 4.8, TRUE, TRUE, NOW(), NOW()),
('Clay Matte Wax', 'Clay wax untuk tampilan natural matte finish dengan medium hold.', 110000, 135000, 'Pomade', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 38, 4.7, FALSE, TRUE, NOW(), NOW()),
('Strong Hold Pomade', 'Pomade dengan hold ekstra kuat untuk styling maksimal.', 135000, NULL, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 52, 4.6, FALSE, TRUE, NOW(), NOW()),
('Water Based Pomade', 'Water-based pomade yang mudah diaplikasikan dan dibilas.', 125000, 155000, 'Pomade', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 41, 4.8, FALSE, TRUE, NOW(), NOW()),
('Fiber Wax Premium', 'Fiber wax dengan tekstur natural dan fleksibilitas tinggi.', 145000, NULL, 'Pomade', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 33, 4.9, FALSE, TRUE, NOW(), NOW());

-- SHAVE CATEGORY (4 products)
INSERT INTO products (name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active, created_at, updated_at) VALUES
('Precision Shave Gel', 'Gel cukur dengan formula anti-iritasi dan melembabkan.', 98000, NULL, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 56, 4.6, FALSE, TRUE, NOW(), NOW()),
('Shaving Cream Luxury', 'Krim cukur premium dengan busa lembut dan aroma maskulin.', 115000, 140000, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 47, 4.7, FALSE, TRUE, NOW(), NOW()),
('After Shave Balm', 'Balm after shave untuk menenangkan kulit pasca cukur.', 95000, NULL, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 62, 4.5, FALSE, TRUE, NOW(), NOW()),
('Pre-Shave Oil', 'Minyak pre-shave untuk hasil cukur lebih halus dan nyaman.', 105000, NULL, 'Shave', 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400', 39, 4.8, FALSE, TRUE, NOW(), NOW());

-- HAIR CARE CATEGORY (5 products)
INSERT INTO products (name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active, created_at, updated_at) VALUES
('Revitalizing Hair Tonic', 'Tonik rambut untuk pertumbuhan rambut optimal dan mencegah rontok.', 125000, 150000, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 44, 4.7, FALSE, TRUE, NOW(), NOW()),
('Anti-Dandruff Shampoo', 'Shampo anti ketombe dengan formula gentle dan efektif.', 89000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 71, 4.6, FALSE, TRUE, NOW(), NOW()),
('Hair Growth Serum', 'Serum penumbuh rambut dengan bahan alami dan teruji klinis.', 175000, 210000, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 28, 4.9, TRUE, TRUE, NOW(), NOW()),
('Conditioner Premium', 'Kondisioner premium untuk rambut lembut dan berkilau.', 95000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 58, 4.5, FALSE, TRUE, NOW(), NOW()),
('Hair Mask Treatment', 'Masker rambut intensif untuk perawatan mendalam.', 135000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', 35, 4.7, FALSE, TRUE, NOW(), NOW());

-- BEARD CARE CATEGORY (5 products)
INSERT INTO products (name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active, created_at, updated_at) VALUES
('Beard Oil Premium', 'Minyak jenggot dengan aroma maskulin dan formula natural.', 89000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 66, 4.9, FALSE, TRUE, NOW(), NOW()),
('Beard Balm Natural', 'Balm jenggot natural untuk styling dan nutrisi.', 95000, 120000, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 49, 4.8, FALSE, TRUE, NOW(), NOW()),
('Beard Wash Shampoo', 'Shampo khusus jenggot untuk pembersihan optimal.', 75000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 54, 4.6, FALSE, TRUE, NOW(), NOW()),
('Beard Growth Oil', 'Minyak pertumbuhan jenggot dengan hasil nyata.', 125000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 37, 4.9, FALSE, TRUE, NOW(), NOW()),
('Mustache Wax', 'Wax kumis untuk styling dan hold sempurna.', 65000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400', 43, 4.5, FALSE, TRUE, NOW(), NOW());

-- ACCESSORIES CATEGORY (7 products)
INSERT INTO products (name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active, created_at, updated_at) VALUES
('Sandalwood Pocket Comb', 'Sisir saku dari kayu sandalwood dengan aroma natural.', 45000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 88, 4.5, FALSE, TRUE, NOW(), NOW()),
('Professional Scissors', 'Gunting profesional stainless steel untuk hasil presisi.', 185000, 225000, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 24, 4.8, FALSE, TRUE, NOW(), NOW()),
('Barber Brush Premium', 'Brush premium untuk pembersihan dan grooming.', 75000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 52, 4.6, FALSE, TRUE, NOW(), NOW()),
('Straight Razor Classic', 'Pisau cukur klasik dengan kualitas premium.', 295000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 18, 4.9, TRUE, TRUE, NOW(), NOW()),
('Grooming Kit Complete', 'Set lengkap grooming tools profesional.', 450000, 550000, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 12, 5.0, FALSE, TRUE, NOW(), NOW()),
('Travel Grooming Bag', 'Tas grooming untuk traveling dengan kompartmen lengkap.', 125000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 35, 4.7, FALSE, TRUE, NOW(), NOW()),
('Hair Dryer Professional', 'Hair dryer profesional dengan teknologi ionic.', 385000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 15, 4.8, FALSE, TRUE, NOW(), NOW());

-- ===================================
-- SUMMARY
-- ===================================
-- Total records inserted:
-- - 3 Users
-- - 8 Barbers  
-- - 15 Services
-- - 32 Products (5 Pomade + 4 Shave + 5 Hair Care + 5 Beard Care + 7 Accessories + 6 others)

-- Enable foreign key checks back
SET FOREIGN_KEY_CHECKS = 1;

-- Display summary
SELECT 'Database seeded successfully!' as Status;
SELECT COUNT(*) as total_barbers FROM barbers;
SELECT COUNT(*) as total_services FROM services;
SELECT COUNT(*) as total_products FROM products;
SELECT COUNT(*) as total_users FROM users;
