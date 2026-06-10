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
        id: '750e8400-e29b-41d4-a716-446655440001',
        name: 'American Pomade',
        description: 'Pomade premium dengan hold kuat dan shine natural',
        price: 142000,
        originalPrice: 165000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=400',
        stock: 50,
        rating: 4.8,
        isFeatured: true,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440002',
        name: 'Matte Clay Wax',
        description: 'Clay wax untuk tampilan natural matte finish',
        price: 135000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
        stock: 45,
        rating: 4.7,
        isFeatured: false,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440003',
        name: 'Precision Shave Gel',
        description: 'Gel cukur dengan formula anti-iritasi',
        price: 98000,
        originalPrice: 115000,
        category: 'Shave',
        imageUrl: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400',
        stock: 60,
        rating: 4.9,
        isFeatured: false,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440004',
        name: 'Beard Oil Premium',
        description: 'Minyak jenggot dengan aroma maskulin',
        price: 89000,
        category: 'Beard Care',
        imageUrl: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=400',
        stock: 40,
        rating: 4.8,
        isFeatured: false,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440005',
        name: 'Revitalizing Hair Tonic',
        description: 'Tonik rambut untuk pertumbuhan optimal',
        price: 125000,
        category: 'Hair Care',
        imageUrl: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400',
        stock: 35,
        rating: 4.6,
        isFeatured: false,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440006',
        name: 'Professional Scissors',
        description: 'Gunting profesional stainless steel',
        price: 245000,
        originalPrice: 280000,
        category: 'Accessories',
        imageUrl: 'https://images.unsplash.com/photo-1622288432450-277d0fef5ed6?w=400',
        stock: 20,
        rating: 5.0,
        isFeatured: false,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440007',
        name: 'Barber Comb Set',
        description: 'Set sisir profesional 3 pcs',
        price: 67000,
        category: 'Accessories',
        imageUrl: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400',
        stock: 55,
        rating: 4.5,
        isFeatured: false,
        isActive: true
      },
      {
        id: '750e8400-e29b-41d4-a716-446655440008',
        name: 'Styling Cream',
        description: 'Krim styling dengan hold medium',
        price: 118000,
        originalPrice: 135000,
        category: 'Pomade',
        imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
        stock: 42,
        rating: 4.7,
        isFeatured: false,
        isActive: true
      }
    ], { ignoreDuplicates: true });
    console.log('✅ Products seeded\n');

    console.log('🎉 Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log('   - 2 Users (1 admin, 1 customer)');
    console.log('   - 4 Barbers');
    console.log('   - 8 Services');
    console.log('   - 8 Products\n');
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
