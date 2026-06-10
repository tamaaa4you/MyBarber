/**
 * Quick Database Check Script
 * Checks if bookings and orders exist in database
 */

// Load environment variables FIRST
require('dotenv').config();

const { Booking, Order, User, Barber } = require('./models');

async function checkDatabase() {
  console.log('\n' + '='.repeat(60));
  console.log('📊 DATABASE CHECK');
  console.log('='.repeat(60));

  try {
    // Check bookings
    console.log('\n📅 BOOKINGS:');
    const bookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Barber, as: 'barber', attributes: ['id', 'name'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: 10,
      raw: false
    });

    console.log(`   Total bookings: ${bookings.length}`);
    if (bookings.length > 0) {
      console.log('\n   Latest bookings:');
      bookings.forEach((booking, i) => {
        const b = booking.toJSON();
        console.log(`   ${i + 1}. ID: ${b.id}`);
        console.log(`      User: ${b.user?.name || 'N/A'} (ID: ${b.userId})`);
        console.log(`      Barber: ${b.barber?.name || 'N/A'} (ID: ${b.barberId})`);
        console.log(`      Date: ${b.bookingDate} ${b.bookingTime}`);
        console.log(`      Status: ${b.status}`);
        console.log(`      Created: ${b.createdAt}`);
        console.log('');
      });
    } else {
      console.log('   ⚠️  No bookings found in database');
    }

    // Check orders
    console.log('\n🛒 ORDERS:');
    const orders = await Order.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ],
      order: [['createdAt', 'DESC']],
      limit: 10,
      raw: false
    });

    console.log(`   Total orders: ${orders.length}`);
    if (orders.length > 0) {
      console.log('\n   Latest orders:');
      orders.forEach((order, i) => {
        const o = order.toJSON();
        console.log(`   ${i + 1}. ID: ${o.id}`);
        console.log(`      Order Number: ${o.orderNumber}`);
        console.log(`      User: ${o.user?.name || 'N/A'} (ID: ${o.userId})`);
        console.log(`      Total: Rp ${o.totalAmount}`);
        console.log(`      Status: ${o.status}`);
        console.log(`      Created: ${o.createdAt}`);
        console.log('');
      });
    } else {
      console.log('   ⚠️  No orders found in database');
    }

    // Check users
    console.log('\n👥 USERS:');
    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'role'],
      order: [['createdAt', 'DESC']],
      limit: 5
    });

    console.log(`   Total users: ${users.length}`);
    users.forEach((user, i) => {
      const u = user.toJSON();
      console.log(`   ${i + 1}. ${u.name} (${u.email}) - Role: ${u.role}`);
    });

    console.log('\n' + '='.repeat(60));
    console.log('✅ DATABASE CHECK COMPLETE');
    console.log('='.repeat(60) + '\n');

  } catch (error) {
    console.error('\n❌ Error checking database:', error.message);
    console.error('Stack:', error.stack);
  }

  process.exit(0);
}

checkDatabase();
