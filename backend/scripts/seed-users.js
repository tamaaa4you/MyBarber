/**
 * Seed Users Script
 * Creates default users for testing
 */

require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/database');
const User = require('../models/User');

const defaultUsers = [
  {
    name: 'MG User',
    email: 'mg@gmail.com',
    password: 'mong123',
    phone: '+6281234567890',
    role: 'customer'
  },
  {
    name: 'Tama User',
    email: 'tama@gmail.com',
    password: 'tama123',
    phone: '+6281234567891',
    role: 'customer'
  },
  {
    name: 'Admin MyBarber',
    email: 'admin@mybarber.com',
    password: 'admin123',
    phone: '+6281234567892',
    role: 'admin'
  }
];

async function seedUsers() {
  try {
    console.log('🌱 Starting user seeding...\n');

    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Sync User model
    await User.sync({ alter: true });
    console.log('✅ User table synced\n');

    // Create users
    for (const userData of defaultUsers) {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({ where: { email: userData.email } });
        
        if (existingUser) {
          console.log(`⚠️  User ${userData.email} already exists, skipping...`);
          continue;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        // Create user
        await User.create({
          ...userData,
          password: hashedPassword
        });

        console.log(`✅ Created user: ${userData.email} (${userData.role})`);
      } catch (error) {
        console.error(`❌ Error creating user ${userData.email}:`, error.message);
      }
    }

    console.log('\n🎉 User seeding completed!\n');
    console.log('📋 Default Users:');
    console.log('   Customer 1: mg@gmail.com / mong123');
    console.log('   Customer 2: tama@gmail.com / tama123');
    console.log('   Admin: admin@mybarber.com / admin123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedUsers();
