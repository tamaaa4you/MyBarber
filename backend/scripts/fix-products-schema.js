/**
 * Fix Products Table Schema
 * Adds missing columns to products table
 */

require('dotenv').config();
const { sequelize } = require('../config/database');
const fs = require('fs');
const path = require('path');

async function fixProductsSchema() {
  try {
    console.log('🔧 Fixing products table schema...\n');

    // Read SQL file
    const sqlFile = path.join(__dirname, '../database/migrations/fix_products_table.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');

    // Split by semicolon and execute each statement
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    for (const statement of statements) {
      try {
        await sequelize.query(statement);
      } catch (error) {
        // Ignore errors for SELECT 1 statements
        if (!statement.includes('SELECT 1')) {
          console.error(`Error executing: ${statement.substring(0, 50)}...`);
          console.error(error.message);
        }
      }
    }

    console.log('✅ Products table schema fixed successfully!\n');

    // Verify columns exist
    const [results] = await sequelize.query(`
      SELECT COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE, COLUMN_DEFAULT
      FROM INFORMATION_SCHEMA.COLUMNS
      WHERE TABLE_SCHEMA = 'mybarber_db'
      AND TABLE_NAME = 'products'
      ORDER BY ORDINAL_POSITION
    `);

    console.log('📊 Products table columns:');
    console.log('─'.repeat(80));
    results.forEach(col => {
      console.log(`  ${col.COLUMN_NAME.padEnd(20)} ${col.COLUMN_TYPE.padEnd(20)} ${col.IS_NULLABLE === 'YES' ? 'NULL' : 'NOT NULL'}`);
    });
    console.log('─'.repeat(80) + '\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing products schema:', error);
    process.exit(1);
  }
}

fixProductsSchema();
