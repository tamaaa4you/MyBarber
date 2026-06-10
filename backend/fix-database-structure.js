const mysql = require('mysql2/promise');
require('dotenv').config();

async function fixDatabaseStructure() {
  let connection;
  
  try {
    console.log('🔧 Connecting to database...');
    
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'mybarber_db',
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Connected to database');

    // Check if service_ids column exists
    console.log('\n📋 Checking bookings table structure...');
    const [columns] = await connection.query(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = '${process.env.DB_NAME || 'mybarber_db'}' 
      AND TABLE_NAME = 'bookings'
    `);

    const columnNames = columns.map(c => c.COLUMN_NAME);
    console.log('Existing columns:', columnNames);

    // Add service_ids if missing
    if (!columnNames.includes('service_ids')) {
      console.log('\n➕ Adding service_ids column...');
      await connection.query(`
        ALTER TABLE bookings 
        ADD COLUMN service_ids TEXT COMMENT 'Comma-separated service IDs'
        AFTER barber_id
      `);
      console.log('✅ service_ids column added');
    } else {
      console.log('✅ service_ids column already exists');
    }

    // Verify final structure
    console.log('\n📋 Final bookings table structure:');
    const [structure] = await connection.query('DESCRIBE bookings');
    console.table(structure);

    console.log('\n✅ Database structure fixed successfully!');
    
  } catch (error) {
    console.error('❌ Error fixing database:', error);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n🔌 Database connection closed');
    }
  }
}

// Run the fix
fixDatabaseStructure()
  .then(() => {
    console.log('\n🎉 All done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Fix failed:', error);
    process.exit(1);
  });
