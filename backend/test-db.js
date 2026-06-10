require('dotenv').config();
const { sequelize } = require('./config/database');
const User = require('./models/User');

async function testDatabase() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Test connection
    await sequelize.authenticate();
    console.log('✅ Database connection successful');
    
    // Check if tables exist
    const tables = await sequelize.getQueryInterface().showAllTables();
    console.log('📋 Tables in database:', tables);
    
    // Count users
    const userCount = await User.count();
    console.log(`👥 Total users in database: ${userCount}`);
    
    // List all users
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'role', 'isActive']
    });
    console.log('👤 Users:', users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      active: u.isActive
    })));
    
    console.log('✅ Database test completed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database test failed:', error);
    process.exit(1);
  }
}

testDatabase();