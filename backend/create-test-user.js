/**
 * Create Test User if not exists
 */

require('dotenv').config();
const bcrypt = require('bcryptjs');
const { User } = require('./models');

async function createTestUser() {
  console.log('\n📝 Creating test user...\n');

  try {
    // Check if user exists
    const existing = await User.findOne({ where: { email: 'john@example.com' } });

    if (existing) {
      console.log('✅ Test user already exists:');
      console.log('   Email: john@example.com');
      console.log('   Password: password123');
      console.log('   Name:', existing.name);
      console.log('   ID:', existing.id);
      console.log('\nYou can use this for testing!');
      process.exit(0);
    }

    // Create new user
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      phone: '08123456789',
      password: hashedPassword,
      role: 'customer'
    });

    console.log('✅ Test user created successfully!');
    console.log('\n📋 Login credentials:');
    console.log('   Email: john@example.com');
    console.log('   Password: password123');
    console.log('   Name:', user.name);
    console.log('   ID:', user.id);
    console.log('\nUse these credentials to login in Flutter app!');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }

  process.exit(0);
}

createTestUser();
