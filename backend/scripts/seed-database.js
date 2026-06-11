/**
 * Database Seeding Script
 * Run: node scripts/seed-database.js
 */

require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/database');
const {
  User,
  Barber,
  Service,
  Product
} = require('../models');

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Sync database (this will create tables if they don't exist)
    await sequelize.sync({ force: false });
    console.log('✅ Database synced\n');

    // Seed Users
    console.log('👤 Seeding users...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    const customerPassword = await bcrypt.hash('customer123', 10);

    await User.bulkCreate([
      {
        id: '850e8400-e29b-41d4-a716-446655440001',
        name: 'Admin MyBarber',
        email: 'admin@mybarber.id',
        phone: '+6281234567890',
        password: adminPassword,
        role: 'admin',
        isActive: true
      },
      {
        id: '850e8400-e29b-41d4-a716-446655440002',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+6281234567891',
        password: customerPassword,
        role: 'customer',
        isActive: true
      }
    ], { ignoreDuplicates: true });
    console.log('✅ Users seeded\n');

    // Seed Barbers
    console.log('💈 Seeding barbers...');
    await Barber.bulkCreate([
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'Ryan Adi',
        specialty: 'Classic & Modern Cuts',
        experience: '8 Years Experience',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
        bio: 'Spesialis potongan klasik dan modern dengan sentuhan profesional',
        isAvailable: true,
        workingHours: {
          start: '09:00',
          end: '17:00',
          breakStart: '12:00',
          breakEnd: '13:00'
        }
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        name: 'Dimas Pratama',
        specialty: 'Hair Coloring Expert',
        experience: '6 Years Experience',
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        bio: 'Ahli pewarnaan rambut dengan teknik terkini',
        isAvailable: true,
        workingHours: {
          start: '09:00',
          end: '17:00',
          breakStart: '12:00',
          breakEnd: '13:00'
        }
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        name: 'Anggiena',
        specialty: 'Beard Specialist',
        experience: '5 Years Experience',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
        bio: 'Spesialis perawatan jenggot dan kumis',
        isAvailable: true,
        workingHours: {
          start: '09:00',
          end: '17:00',
          breakStart: '12:00',
          breakEnd: '13:00'
        }
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        name: 'Budi Santoso',
        specialty: 'Traditional Barber',
        experience: '10 Years Experience',
        rating: 5.0,
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        bio: 'Master barberman dengan pengalaman lebih dari 10 tahun',
        isAvailable: true,
        workingHours: {
          start: '09:00',
          end: '17:00',
          breakStart: '12:00',
          breakEnd: '13:00'
        }
      }
    ], { ignoreDuplicates: true });
    console.log('✅ Barbers seeded\n');

    // Seed Services
    console.log('✂️  Seeding services...');
    await Service.bulkCreate([
      {
        id: '650e8400-e29b-41d4-a716-446655440001',
        name: 'Executive Signature Cut',
        description: 'Potongan rambut premium dengan konsultasi styling',
        price: 80000,
        durationMinutes: 45,
        category: 'Haircut',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440002',
        name: 'Classic Gentleman Cut',
        description: 'Potongan klasik untuk tampilan profesional',
        price: 65000,
        durationMinutes: 40,
        category: 'Haircut',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440003',
        name: 'Modern Fade',
        description: 'Potongan modern dengan teknik fade',
        price: 75000,
        durationMinutes: 50,
        category: 'Haircut',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440004',
        name: 'Traditional Hot Towel Shave',
        description: 'Cukur tradisional dengan hot towel treatment',
        price: 55000,
        durationMinutes: 30,
        category: 'Shaving',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440005',
        name: 'Beard Sculpting & Lining',
        description: 'Penataan dan pembentukan jenggot profesional',
        price: 35000,
        durationMinutes: 25,
        category: 'Beard',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440006',
        name: 'Hair Coloring',
        description: 'Pewarnaan rambut dengan produk premium',
        price: 160000,
        durationMinutes: 90,
        category: 'Coloring',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440007',
        name: 'Hair Treatment & Spa',
        description: 'Perawatan rambut lengkap dengan spa',
        price: 95000,
        durationMinutes: 60,
        category: 'Treatment',
        isActive: true
      },
      {
        id: '650e8400-e29b-41d4-a716-446655440008',
        name: 'Kids Haircut',
        description: 'Potongan rambut khusus anak-anak',
        price: 45000,
        durationMinutes: 30,
        category: 'Haircut',
        isActive: true
      }
    ], { ignoreDuplicates: true });
    console.log('✅ Services seeded\n');

    // Seed Products
    console.log('🛍️  Seeding products...');
    await Product.bulkCreate([
      {
        id: 1,
        name: 'American Pomade Classic',
        description: 'Pomade premium dengan hold kuat dan shine natural',
        price: 142000,
        originalPrice: 180000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
        stock: 50,
        rating: 4.8,
        isFeatured: true,
        isActive: true
      },
      {
        id: 2,
        name: 'Precision Shave Gel',
        description: 'Gel cukur dengan formula anti-iritasi',
        price: 98000,
        category: 'Shave',
        imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
        stock: 60,
        rating: 4.6,
        isFeatured: false,
        isActive: true
      },
      {
        id: 3,
        name: 'Revitalizing Hair Tonic',
        description: 'Tonik rambut untuk pertumbuhan optimal',
        price: 125000,
        originalPrice: 150000,
        category: 'Hair Care',
        imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
        stock: 35,
        rating: 4.7,
        isFeatured: false,
        isActive: true
      },
      {
        id: 4,
        name: 'Sandalwood Pocket Comb',
        description: 'Sisir saku kayu cendana premium',
        price: 45000,
        category: 'Accessories',
        imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
        stock: 55,
        rating: 4.5,
        isFeatured: false,
        isActive: true
      },
      {
        id: 5,
        name: 'Beard Oil Premium',
        description: 'Minyak jenggot dengan aroma maskulin',
        price: 89000,
        category: 'Beard Care',
        imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
        stock: 40,
        rating: 4.9,
        isFeatured: false,
        isActive: true
      },
      {
        id: 6,
        name: 'Clay Matte Wax',
        description: 'Clay wax untuk tampilan natural matte finish',
        price: 110000,
        originalPrice: 135000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
        stock: 45,
        rating: 4.7,
        isFeatured: false,
        isActive: true
      },
      {
        id: 13,
        name: 'Strong Hold Pomade',
        description: 'Pomade dengan hold ekstra kuat',
        price: 135000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
        stock: 30,
        rating: 4.6,
        isFeatured: false,
        isActive: true
      },
      {
        id: 14,
        name: 'Water Based Pomade',
        description: 'Pomade berbasis air mudah dibersihkan',
        price: 125000,
        originalPrice: 155000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
        stock: 42,
        rating: 4.8,
        isFeatured: false,
        isActive: true
      },
      {
        id: 15,
        name: 'Fiber Wax Premium',
        description: 'Fiber wax untuk tekstur natural',
        price: 145000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400',
        stock: 38,
        rating: 4.9,
        isFeatured: false,
        isActive: true
      },
      {
        id: 16,
        name: 'Shaving Cream Luxury',
        description: 'Krim cukur mewah dengan pelembab',
        price: 115000,
        originalPrice: 140000,
        category: 'Shave',
        imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
        stock: 50,
        rating: 4.7,
        isFeatured: false,
        isActive: true
      },
      {
        id: 17,
        name: 'After Shave Balm',
        description: 'Balm setelah cukur menenangkan kulit',
        price: 95000,
        category: 'Shave',
        imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
        stock: 45,
        rating: 4.5,
        isFeatured: false,
        isActive: true
      },
      {
        id: 18,
        name: 'Pre-Shave Oil',
        description: 'Minyak persiapan sebelum cukur',
        price: 105000,
        category: 'Shave',
        imageUrl: 'https://images.unsplash.com/photo-1621607512022-6aecc4fed814?w=400',
        stock: 40,
        rating: 4.8,
        isFeatured: false,
        isActive: true
      },
      {
        id: 19,
        name: 'Anti-Dandruff Shampoo',
        description: 'Shampo anti ketombe',
        price: 89000,
        category: 'Hair Care',
        imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
        stock: 60,
        rating: 4.6,
        isFeatured: false,
        isActive: true
      },
      {
        id: 20,
        name: 'Hair Growth Serum',
        description: 'Serum untuk pertumbuhan rambut',
        price: 175000,
        originalPrice: 210000,
        category: 'Hair Care',
        imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
        stock: 25,
        rating: 4.9,
        isFeatured: true,
        isActive: true
      },
      {
        id: 21,
        name: 'Conditioner Premium',
        description: 'Kondisioner rambut premium',
        price: 95000,
        category: 'Hair Care',
        imageUrl: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400',
        stock: 55,
        rating: 4.5,
        isFeatured: false,
        isActive: true
      }
    ], { updateOnDuplicate: ['name', 'description', 'price', 'originalPrice', 'category', 'imageUrl', 'stock', 'rating', 'isFeatured', 'isActive'] });
    console.log('✅ Products seeded\n');

    console.log('🎉 Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log('   - 2 Users (1 admin, 1 customer)');
    console.log('   - 4 Barbers');
    console.log('   - 8 Services');
    console.log('   - 16 Products\n');
    console.log('🔐 Login credentials:');
    console.log('   Admin: admin@mybarber.id / admin123');
    console.log('   Customer: john@example.com / customer123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
