/**
 * Check Products in Database
 */

require('dotenv').config();
const { sequelize } = require('./config/database');

async function checkProducts() {
  try {
    console.log('🔍 Checking products in database...\n');

    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Check products table structure
    const [tableInfo] = await sequelize.query("DESCRIBE products");
    console.log('📊 Products table structure:');
    console.log(tableInfo);
    console.log('\n');

    // Check products data
    const [products] = await sequelize.query("SELECT id, name, price, stock FROM products LIMIT 5");
    console.log('📦 Sample products:');
    console.table(products);
    console.log('\n');

    // Check orders
    const [orders] = await sequelize.query(`
      SELECT o.id, o.order_number, o.total_amount, o.status, 
             oi.product_id, oi.quantity, oi.price
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      ORDER BY o.id DESC
      LIMIT 5
    `);
    console.log('📋 Recent orders:');
    console.table(orders);
    console.log('\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

checkProducts();
