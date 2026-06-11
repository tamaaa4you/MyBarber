require('dotenv').config();
const { sequelize } = require('../config/database');

async function fixEnumStatus() {
  try {
    console.log('🔧 Step 1: Alter ENUM to allow conversion...');
    
    // First, temporarily change column to VARCHAR to allow any value
    await sequelize.query(
      "ALTER TABLE orders MODIFY COLUMN status VARCHAR(50)"
    );
    console.log('   ✅ Changed to VARCHAR');
    
    // Update empty statuses
    const [result] = await sequelize.query(
      "UPDATE orders SET status = 'completed' WHERE status = '' OR status IS NULL"
    );
    console.log(`   ✅ Updated ${result.affectedRows} orders`);
    
    // Change back to ENUM with new values (without shipped/delivered)
    await sequelize.query(
      "ALTER TABLE orders MODIFY COLUMN status ENUM('pending', 'processing', 'completed', 'cancelled') DEFAULT 'processing'"
    );
    console.log('   ✅ Changed back to ENUM');
    
    // Verify
    const [orders] = await sequelize.query(
      'SELECT id, order_number, status FROM orders ORDER BY id'
    );
    console.log('\n📋 All Orders After Fix:');
    console.table(orders);
    
    console.log('\n✅ Fix completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixEnumStatus();
