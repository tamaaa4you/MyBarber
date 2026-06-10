-- Seed Data for MyBarber Indonesia Database (MySQL)

USE mybarber_db;

-- Insert Barbers
INSERT INTO barbers (id, name, specialty, experience, rating, image_url, bio, is_available, working_hours) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Ryan Adi', 'Classic & Modern Cuts', '8 Years Experience', 4.9, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400', 'Spesialis potongan klasik dan modern dengan sentuhan profesional', TRUE, '{"start":"09:00","end":"17:00","breakStart":"12:00","breakEnd":"13:00"}'),
('550e8400-e29b-41d4-a716-446655440002', 'Dimas Pratama', 'Hair Coloring Expert', '6 Years Experience', 4.8, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', 'Ahli pewarnaan rambut dengan teknik terkini', TRUE, '{"start":"09:00","end":"17:00","breakStart":"12:00","breakEnd":"13:00"}'),
('550e8400-e29b-41d4-a716-446655440003', 'Anggiena', 'Beard Specialist', '5 Years Experience', 4.9, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', 'Spesialis perawatan jenggot dan kumis', TRUE, '{"start":"09:00","end":"17:00","breakStart":"12:00","breakEnd":"13:00"}'),
('550e8400-e29b-41d4-a716-446655440004', 'Budi Santoso', 'Traditional Barber', '10 Years Experience', 5.0, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 'Master barberman dengan pengalaman lebih dari 10 tahun', TRUE, '{"start":"09:00","end":"17:00","breakStart":"12:00","breakEnd":"13:00"}');

-- Insert Services
INSERT INTO services (id, name, description, price, duration_minutes, category, is_active) VALUES
('650e8400-e29b-41d4-a716-446655440001', 'Executive Signature Cut', 'Potongan rambut premium dengan konsultasi styling', 80000, 45, 'Haircut', TRUE),
('650e8400-e29b-41d4-a716-446655440002', 'Classic Gentleman Cut', 'Potongan klasik untuk tampilan profesional', 65000, 40, 'Haircut', TRUE),
('650e8400-e29b-41d4-a716-446655440003', 'Modern Fade', 'Potongan modern dengan teknik fade', 75000, 50, 'Haircut', TRUE),
('650e8400-e29b-41d4-a716-446655440004', 'Traditional Hot Towel Shave', 'Cukur tradisional dengan hot towel treatment', 55000, 30, 'Shaving', TRUE),
('650e8400-e29b-41d4-a716-446655440005', 'Beard Sculpting & Lining', 'Penataan dan pembentukan jenggot profesional', 35000, 25, 'Beard', TRUE),
('650e8400-e29b-41d4-a716-446655440006', 'Hair Coloring', 'Pewarnaan rambut dengan produk premium', 160000, 90, 'Coloring', TRUE),
('650e8400-e29b-41d4-a716-446655440007', 'Hair Treatment & Spa', 'Perawatan rambut lengkap dengan spa', 95000, 60, 'Treatment', TRUE),
('650e8400-e29b-41d4-a716-446655440008', 'Kids Haircut', 'Potongan rambut khusus anak-anak', 45000, 30, 'Haircut', TRUE);

-- Insert Products
INSERT INTO products (id, name, description, price, original_price, category, image_url, stock, rating, is_featured, is_active) VALUES
('750e8400-e29b-41d4-a716-446655440001', 'American Pomade', 'Pomade premium dengan hold kuat dan shine natural', 142000, 165000, 'Pomade', 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=400', 50, 4.8, TRUE, TRUE),
('750e8400-e29b-41d4-a716-446655440002', 'Matte Clay Wax', 'Clay wax untuk tampilan natural matte finish', 135000, NULL, 'Pomade', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400', 45, 4.7, FALSE, TRUE),
('750e8400-e29b-41d4-a716-446655440003', 'Precision Shave Gel', 'Gel cukur dengan formula anti-iritasi', 98000, 115000, 'Shave', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400', 60, 4.9, FALSE, TRUE),
('750e8400-e29b-41d4-a716-446655440004', 'Beard Oil Premium', 'Minyak jenggot dengan aroma maskulin', 89000, NULL, 'Beard Care', 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400', 40, 4.8, FALSE, TRUE),
('750e8400-e29b-41d4-a716-446655440005', 'Revitalizing Hair Tonic', 'Tonik rambut untuk pertumbuhan optimal', 125000, NULL, 'Hair Care', 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400', 35, 4.6, FALSE, TRUE),
('750e8400-e29b-41d4-a716-446655440006', 'Professional Scissors', 'Gunting profesional stainless steel', 245000, 280000, 'Accessories', 'https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?w=400', 20, 5.0, FALSE, TRUE),
('750e8400-e29b-41d4-a716-446655440007', 'Barber Comb Set', 'Set sisir profesional 3 pcs', 67000, NULL, 'Accessories', 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400', 55, 4.5, FALSE, TRUE),
('750e8400-e29b-41d4-a716-446655440008', 'Styling Cream', 'Krim styling dengan hold medium', 118000, 135000, 'Pomade', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400', 42, 4.7, FALSE, TRUE);

-- Insert Sample Admin User (password: admin123)
-- Note: Hash password menggunakan bcrypt sebelum production
INSERT INTO users (id, name, email, phone, password, role, is_active) VALUES
('850e8400-e29b-41d4-a716-446655440001', 'Admin MyBarber', 'admin@mybarber.id', '+6281234567890', '$2a$10$YourHashedPasswordHere', 'admin', TRUE);

-- Insert Sample Customer User (password: customer123)
INSERT INTO users (id, name, email, phone, password, role, is_active) VALUES
('850e8400-e29b-41d4-a716-446655440002', 'John Doe', 'john@example.com', '+6281234567891', '$2a$10$YourHashedPasswordHere', 'customer', TRUE);

-- Note: The password hashes above are placeholders. 
-- In production, use bcrypt to hash actual passwords.
-- Example in Node.js:
-- const bcrypt = require('bcryptjs');
-- const hash = await bcrypt.hash('admin123', 10);
