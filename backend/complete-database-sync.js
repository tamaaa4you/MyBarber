const mysql = require('mysql2/promise');
require('dotenv').config();

async function syncDatabaseStructure() {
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

    console.log('✅ Connected to database\n');

    // ========== FIX BOOKINGS TABLE ==========
    console.log('📋 Syncing BOOKINGS table...');
    
    const bookingsColumns = {
      'total_duration': "INT DEFAULT 0 COMMENT 'Total duration in minutes'",
      'rating': "INT NULL CHECK (rating >= 1 AND rating <= 5)",
      'review': "TEXT NULL"
    };

    for (const [column, definition] of Object.entries(bookingsColumns)) {
      const [exists] = await connection.query(`
        SELECT COUNT(*) as count
        FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'bookings' AND COLUMN_NAME = ?
      `, [process.env.DB_NAME || 'mybarber_db', column]);

      if (exists[0].count === 0) {
        console.log(`  ➕ Adding column: ${column}`);
        await connection.query(`ALTER TABLE bookings ADD COLUMN ${column} ${definition}`);
      } else {
        console.log(`  ✅ Column exists: ${column}`);
      }
    }

    // ========== FIX ORDERS TABLE ==========
    console.log('\n📦 Syncing ORDERS table...');
    
    // Check if orders table exists
    const [tablesResult] = await connection.query(`
      SELECT COUNT(*) as count
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'orders'
    `, [process.env.DB_NAME || 'mybarber_db']);

    if (tablesResult[0].count === 0) {
      console.log('  ➕ Creating orders table...');
      await connection.query(`
        CREATE TABLE orders (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          order_number VARCHAR(50) NOT NULL UNIQUE,
          status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
          total_amount DECIMAL(10,2) NOT NULL,
          payment_method VARCHAR(50),
          payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
          shipping_address TEXT,
          notes TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          INDEX idx_user_id (user_id),
          INDEX idx_order_number (order_number),
          INDEX idx_status (status)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
      `);
      console.log('  ✅ Orders table created');
    } else {
      console.log('  ✅ Orders table exists');
    }

    // ========== FIX ORDER_ITEMS TABLE ==========
    console.log('\n📦 Syncing ORDER_ITEMS table...');
    
    const [orderItemsTableResult] = await connection.query(`
      SELECT COUNT(*) as count
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'order_items'
    `, [process.env.DB_NAME || 'mybarber_db']);

    if (orderItemsTableResult[0].count === 0) {
      console.log('  ➕ Creating order_items table...');
      await connection.query(`
        CREATE TABLE order_items (
          id INT AUTO_INCREMENT PRIMARY KEY,
          order_id INT NOT NULL,
          product_id INT NOT NULL,
          quantity INT NOT NULL DEFAULT 1,
          price DECIMAL(10,2) NOT NULL,
          subtotal DECIMAL(10,2) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
          FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
          INDEX idx_order_id (order_id),
          INDEX idx_product_id (product_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
      `);
      console.log('  ✅ Order_items table created');
    } else {
      console.log('  ✅ Order_items table exists');
    }

    // ========== VERIFY STRUCTURE ==========
    console.log('\n📋 Verifying table structures...\n');
    
    console.log('BOOKINGS TABLE:');
    const [bookingsStructure] = await connection.query('DESCRIBE bookings');
    console.table(bookingsStructure.map(c => ({ 
      Field: c.Field, 
      Type: c.Type, 
      Null: c.Null, 
      Key: c.Key 
    })));

    console.log('\nORDERS TABLE:');
    const [ordersStructure] = await connection.query('DESCRIBE orders');
    console.table(ordersStructure.map(c => ({ 
      Field: c.Field, 
      Type: c.Type, 
      Null: c.Null, 
      Key: c.Key 
    })));

    console.log('\nORDER_ITEMS TABLE:');
    const [orderItemsStructure] = await connection.query('DESCRIBE order_items');
    console.table(orderItemsStructure.map(c => ({ 
      Field: c.Field, 
      Type: c.Type, 
      Null: c.Null, 
      Key: c.Key 
    })));

    console.log('\n✅ Database synchronization completed successfully!');
    
  } catch (error) {
    console.error('❌ Error syncing database:', error);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n🔌 Database connection closed');
    }
  }
}

// Run the sync
syncDatabaseStructure()
  .then(() => {
    console.log('\n🎉 All done! Please restart the backend server.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Sync failed:', error);
    process.exit(1);
  });
