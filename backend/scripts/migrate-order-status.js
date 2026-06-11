require('dotenv').config();
const { Order } = require('../models');
const { sequelize } = require('../config/database');

async function migrateOrderStatus() {
  try {
    console.log('🔄 Migrating order statuses...');
    
    // Update all 'shipped' orders to 'completed'
    const shippedCount = await Order.update(
      { status: 'completed' },
      { where: { status: 'shipped' } }
    );
    console.log(`✅ Updated ${shippedCount[0]} 'shipped' orders to 'completed'`);
    
    // Update all 'delivered' orders to 'completed'
    const deliveredCount = await Order.update(
      { status: 'completed' },
      { where: { status: 'delivered' } }
    );
    console.log(`✅ Updated ${deliveredCount[0]} 'delivered' orders to 'completed'`);
    
    // Update all empty/null status orders to 'completed'
    const [emptyCount] = await sequelize.query(
      "UPDATE orders SET status = 'completed' WHERE status = '' OR status IS NULL"
    );
    console.log(`✅ Updated ${emptyCount.affectedRows || 0} orders with empty status to 'completed'`);
    
    // Show current status distribution
    const [results] = await sequelize.query(
      'SELECT status, COUNT(*) as count FROM orders GROUP BY status'
    );
    
    console.log('\n📊 Current order status distribution:');
    results.forEach(row => {
      console.log(`   ${row.status || '(empty)'}: ${row.count}`);
    });
    
    console.log('\n✅ Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

migrateOrderStatus();
