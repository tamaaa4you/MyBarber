require('dotenv').config();
const { sequelize } = require('../config/database');

async function addStatusColumns() {
  try {
    console.log('🔧 Adding status columns to tables...\n');
    
    await sequelize.authenticate();
    console.log('✅ Database connected\n');
    
    // Check and add status column to barbers table
    try {
      console.log('1️⃣ Checking barbers table...');
      const [columns] = await sequelize.query("SHOW COLUMNS FROM barbers LIKE 'status'");
      
      if (columns.length === 0) {
        console.log('   Adding status column to barbers...');
        await sequelize.query(`
          ALTER TABLE barbers 
          ADD COLUMN status VARCHAR(20) DEFAULT 'active' AFTER experienceYears
        `);
        console.log('   ✅ Status column added to barbers\n');
      } else {
        console.log('   ✅ Status column already exists in barbers\n');
      }
    } catch (error) {
      console.error('   ❌ Error with barbers:', error.message);
    }
    
    // Check and add is_active/isActive to products table
    try {
      console.log('2️⃣ Checking products table...');
      const [columns1] = await sequelize.query("SHOW COLUMNS FROM products LIKE 'is_active'");
      const [columns2] = await sequelize.query("SHOW COLUMNS FROM products LIKE 'isActive'");
      
      if (columns1.length === 0 && columns2.length === 0) {
        console.log('   Adding isActive column to products...');
        await sequelize.query(`
          ALTER TABLE products 
          ADD COLUMN isActive BOOLEAN DEFAULT true AFTER rating
        `);
        console.log('   ✅ isActive column added to products\n');
      } else {
        console.log('   ✅ Active column already exists in products\n');
      }
    } catch (error) {
      console.error('   ❌ Error with products:', error.message);
    }
    
    // Check and add isActive to services table
    try {
      console.log('3️⃣ Checking services table...');
      const [columns] = await sequelize.query("SHOW COLUMNS FROM services LIKE 'isActive'");
      
      if (columns.length === 0) {
        console.log('   Adding isActive column to services...');
        await sequelize.query(`
          ALTER TABLE services 
          ADD COLUMN isActive BOOLEAN DEFAULT true AFTER durationMinutes
        `);
        console.log('   ✅ isActive column added to services\n');
      } else {
        console.log('   ✅ isActive column already exists in services\n');
      }
    } catch (error) {
      console.error('   ❌ Error with services:', error.message);
    }
    
    console.log('═══════════════════════════════════════');
    console.log('✅ Status columns setup completed!');
    console.log('═══════════════════════════════════════\n');
    
    // Verify by showing current data
    console.log('📊 Verifying barbers:');
    const [barbers] = await sequelize.query('SELECT id, name, status FROM barbers LIMIT 5');
    barbers.forEach(b => {
      console.log(`   ${b.id}. ${b.name} - Status: ${b.status}`);
    });
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  }
}

addStatusColumns();
