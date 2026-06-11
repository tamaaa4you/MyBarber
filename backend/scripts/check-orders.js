require('dotenv').config();
const { sequelize } = require('../config/database');

async function checkOrders() {
  try {
    const [orders] = await sequelize.query(
      'SELECT id, order_number, status, created_at FROM orders ORDER BY id'
    );
    
    console.log('\n📋 All Orders:');
    console.table(orders);
    
    // Try to fix empty status
    console.log('\n🔧 Attempting to fix empty statuses...');
    const [result] = await sequelize.query(
      "UPDATE orders SET status = 'completed' WHERE status = '' OR status IS NULL OR LENGTH(TRIM(status)) = 0"
    );
    console.log(`   Rows affected: ${result.affectedRows}`);
    
    // Check again
    const [ordersAfter] = await sequelize.query(
      'SELECT id, order_number, status FROM orders ORDER BY id'
    );
    
    console.log('\n📋 After Fix:');
    console.table(ordersAfter);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

checkOrders();
