/**
 * Fix bookings table schema - remove service_id column
 */

require('dotenv').config();
const { sequelize } = require('./config/database');

async function fixSchema() {
  console.log('\n🔧 FIXING BOOKINGS TABLE SCHEMA\n');

  try {
    // Drop foreign key first
    console.log('1. Dropping foreign key constraint...');
    await sequelize.query(`
      ALTER TABLE bookings
      DROP FOREIGN KEY bookings_ibfk_3;
    `);
    console.log('   ✅ Foreign key dropped');

    // Drop service_id column
    console.log('\n2. Dropping service_id column...');
    await sequelize.query(`
      ALTER TABLE bookings
      DROP COLUMN service_id;
    `);
    console.log('   ✅ Column dropped');

    console.log('\n✅ Schema fixed successfully!');
    console.log('\nBookings table now uses only:');
    console.log('   - service_ids (TEXT) for storing multiple service IDs');
    console.log('\nYou can now create bookings with multiple services!');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    
    if (error.message.includes('check that column/key exists')) {
      console.log('\n💡 Note: Column or key might already be dropped.');
      console.log('   This is OK if you ran this script before.');
    }
  }

  process.exit(0);
}

fixSchema();
