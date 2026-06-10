/**
 * Check database schema
 */

require('dotenv').config();
const { sequelize } = require('./config/database');

async function checkSchema() {
  console.log('\n🗄️  CHECKING DATABASE SCHEMA\n');

  try {
    // Check bookings table
    console.log('📅 BOOKINGS TABLE:');
    const [bookingsColumns] = await sequelize.query(`
      DESCRIBE bookings;
    `);
    
    console.log('   Columns:');
    bookingsColumns.forEach(col => {
      console.log(`     - ${col.Field} (${col.Type}) ${col.Key ? `[${col.Key}]` : ''}`);
    });

    // Check services table
    console.log('\n🛠️  SERVICES TABLE:');
    try {
      const [servicesColumns] = await sequelize.query(`
        DESCRIBE services;
      `);
      
      console.log('   Columns:');
      servicesColumns.forEach(col => {
        console.log(`     - ${col.Field} (${col.Type}) ${col.Key ? `[${col.Key}]` : ''}`);
      });

      // Count services
      const [serviceCount] = await sequelize.query(`
        SELECT COUNT(*) as count FROM services;
      `);
      console.log(`   Total services: ${serviceCount[0].count}`);

    } catch (e) {
      console.log('   ❌ Services table does not exist!');
      console.log('   Error:', e.message);
    }

    // Check barbers table
    console.log('\n👨‍💼 BARBERS TABLE:');
    const [barbersColumns] = await sequelize.query(`
      DESCRIBE barbers;
    `);
    
    console.log('   Columns:');
    barbersColumns.forEach(col => {
      console.log(`     - ${col.Field} (${col.Type}) ${col.Key ? `[${col.Key}]` : ''}`);
    });

    // Count barbers
    const [barberCount] = await sequelize.query(`
      SELECT COUNT(*) as count FROM barbers;
    `);
    console.log(`   Total barbers: ${barberCount[0].count}`);

    // Check foreign keys
    console.log('\n🔗 FOREIGN KEYS ON BOOKINGS:');
    const [fks] = await sequelize.query(`
      SELECT 
        CONSTRAINT_NAME,
        COLUMN_NAME,
        REFERENCED_TABLE_NAME,
        REFERENCED_COLUMN_NAME
      FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = 'mybarber_db'
        AND TABLE_NAME = 'bookings'
        AND REFERENCED_TABLE_NAME IS NOT NULL;
    `);

    fks.forEach(fk => {
      console.log(`   - ${fk.COLUMN_NAME} → ${fk.REFERENCED_TABLE_NAME}.${fk.REFERENCED_COLUMN_NAME}`);
    });

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  }

  process.exit(0);
}

checkSchema();
