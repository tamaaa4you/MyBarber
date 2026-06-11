/**
 * Fix Product ID to use INTEGER instead of UUID
 * This will recreate the products table with proper ID type
 */

require('dotenv').config();
const { sequelize } = require('./config/database');
const { Product } = require('./models');

async function fixProductsTable() {
  try {
    console.log('🔧 Fixing products table...\n');

    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Drop the products table
    console.log('🗑️  Dropping existing products table...');
    await sequelize.query('DROP TABLE IF EXISTS products');
    console.log('✅ Products table dropped\n');

    // Recreate with new schema
    console.log('🆕 Creating products table with INTEGER ID...');
    await Product.sync({ force: true });
    console.log('✅ Products table created\n');

    // Now run seed to populate
    console.log('📌 Please run: node scripts/seed-database.js');
    console.log('   to populate the products table\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixProductsTable();
