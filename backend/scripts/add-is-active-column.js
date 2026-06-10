/**
 * Add is_active column to products table
 */

require('dotenv').config();
const { sequelize } = require('../config/database');

async function addIsActiveColumn() {
  try {
    console.log('🔧 Adding is_active column to products table...\n');

    // Check if column exists
    const [results] = await sequelize.query(`
      SELECT COUNT(*) as count
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = 'mybarber_db'
      AND TABLE_NAME = 'products'
      AND COLUMN_NAME = 'is_active'
    `);

    if (results[0].count > 0) {
      console.log('✅ Column is_active already exists!\n');
    } else {
      // Add the column
      await sequelize.query(`
        ALTER TABLE products
        ADD COLUMN is_active TINYINT(1) DEFAULT 1 NOT NULL
      `);
      console.log('✅ Column is_active added successfully!\n');
    }

    // Verify
    const [columns] = await sequelize.query(`
      SELECT COLUMN_NAME, COLUMN_TYPE, COLUMN_DEFAULT
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = 'mybarber_db'
      AND TABLE_NAME = 'products'
      AND COLUMN_NAME IN ('is_active', 'is_featured', 'original_price')
    `);

    console.log('📊 Verified columns:');
    columns.forEach(col => {
      console.log(`  ✅ ${col.COLUMN_NAME}: ${col.COLUMN_TYPE} (default: ${col.COLUMN_DEFAULT})`);
    });
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

addIsActiveColumn();
