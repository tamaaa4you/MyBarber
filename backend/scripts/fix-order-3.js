require('dotenv').config();
const { sequelize } = require('../config/database');

async function fixOrder() {
  try {
    console.log('🔧 Fixing order #3...');
    
    // Direct SQL update
    const [result] = await sequelize.query(
      "UPDATE orders SET status = 'completed' WHERE id = 3"
    );
    console.log(`   Rows affected: ${result.affectedRows}`);
    
    // Verify
    const [order] = await sequelize.query(
      "SELECT id, order_number, status FROM orders WHERE id = 3"
    );
    console.log('\n✅ Order #3 after fix:');
    console.table(order);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixOrder();
