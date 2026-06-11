require('dotenv').config();
const { sequelize } = require('../config/database');
const { Barber } = require('../models');

async function checkBarberStatus() {
  try {
    console.log('🔍 Checking barber status...\n');
    
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connected\n');
    
    // Get all barbers with their status
    const barbers = await Barber.findAll({
      attributes: ['id', 'name', 'status'],
      raw: true
    });
    
    console.log('📊 Current Barbers Status:');
    console.log('═══════════════════════════════════════');
    barbers.forEach(barber => {
      const statusIcon = barber.status === 'active' ? '✅' : '❌';
      console.log(`${statusIcon} ID: ${barber.id} | ${barber.name.padEnd(20)} | Status: ${barber.status || 'NULL'}`);
    });
    console.log('═══════════════════════════════════════\n');
    
    // Check table structure
    const [results] = await sequelize.query('DESCRIBE barbers');
    const statusColumn = results.find(col => col.Field === 'status');
    
    if (statusColumn) {
      console.log('✅ Status column exists:');
      console.log(`   Type: ${statusColumn.Type}`);
      console.log(`   Null: ${statusColumn.Null}`);
      console.log(`   Default: ${statusColumn.Default}`);
    } else {
      console.log('❌ Status column does NOT exist!');
      console.log('\n⚠️  Need to add status column:');
      console.log('   ALTER TABLE barbers ADD COLUMN status VARCHAR(20) DEFAULT \'active\';');
    }
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkBarberStatus();
