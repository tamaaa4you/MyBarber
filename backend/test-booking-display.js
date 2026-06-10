/**
 * Test script to verify booking data display
 * Tests that bookings are returned with all fields correctly
 */

const axios = require('axios');

const API_BASE = 'http://localhost:3001/api';
const TEST_USER = {
  email: 'john@example.com',
  password: 'password123'
};

async function testBookingDisplay() {
  console.log('\n🧪 Testing Booking Data Display\n');
  console.log('='.repeat(60));

  try {
    // Step 1: Login
    console.log('\n1️⃣ Logging in...');
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, TEST_USER);
    
    const token = loginResponse.data.token;
    const userId = loginResponse.data.user.id;
    console.log(`✅ Logged in as: ${loginResponse.data.user.name} (ID: ${userId})`);

    // Step 2: Fetch bookings
    console.log('\n2️⃣ Fetching user bookings...');
    const fetchResponse = await axios.get(`${API_BASE}/bookings`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const bookings = fetchResponse.data.bookings;
    console.log(`✅ Fetched ${bookings.length} bookings\n`);

    if (bookings.length === 0) {
      console.log('⚠️  No bookings found for this user');
      console.log('   Try creating a booking first');
      process.exit(0);
    }

    // Step 3: Display first booking details
    console.log('📊 First Booking Details:');
    console.log('='.repeat(60));
    const booking = bookings[0];
    
    console.log(`ID:              ${booking.id}`);
    console.log(`User ID:         ${booking.user_id || booking.userId}`);
    console.log(`Barber:          ${booking.barber?.name || 'N/A'}`);
    console.log(`Date:            ${booking.booking_date || booking.bookingDate || 'MISSING ❌'}`);
    console.log(`Time:            ${booking.booking_time || booking.bookingTime || 'MISSING ❌'}`);
    console.log(`Status:          ${booking.status}`);
    console.log(`Total Price:     ${booking.total_price || booking.totalPrice || 'MISSING ❌'}`);
    console.log(`Total Duration:  ${booking.total_duration || booking.totalDuration || 'N/A'} minutes`);
    console.log(`Service IDs:     ${booking.service_ids || booking.serviceIds || 'N/A'}`);
    
    console.log('\n📋 All Fields Present:');
    console.log('='.repeat(60));
    console.log(`Keys: ${Object.keys(booking).join(', ')}`);

    console.log('\n🔍 Validation:');
    console.log('='.repeat(60));
    
    const hasDate = booking.booking_date || booking.bookingDate;
    const hasTime = booking.booking_time || booking.bookingTime;
    const hasPrice = booking.total_price || booking.totalPrice;
    
    console.log(`Date field:  ${hasDate ? '✅ Present' : '❌ MISSING'}`);
    console.log(`Time field:  ${hasTime ? '✅ Present' : '❌ MISSING'}`);
    console.log(`Price field: ${hasPrice ? '✅ Present' : '❌ MISSING'}`);
    
    if (hasPrice) {
      const price = parseFloat(hasPrice);
      if (price > 0) {
        console.log(`Price value: ✅ ${price} (valid)`);
      } else {
        console.log(`Price value: ❌ ${price} (zero or invalid)`);
      }
    }

    // Step 4: Check database directly
    console.log('\n3️⃣ Checking database directly...');
    const { sequelize } = require('./config/database');
    const [rows] = await sequelize.query(
      `SELECT id, booking_date, booking_time, total_price, status 
       FROM bookings 
       WHERE user_id = ? 
       ORDER BY id DESC 
       LIMIT 1`,
      { replacements: [userId] }
    );

    if (rows.length > 0) {
      console.log('✅ Database record:');
      console.log(`   booking_date:  ${rows[0].booking_date}`);
      console.log(`   booking_time:  ${rows[0].booking_time}`);
      console.log(`   total_price:   ${rows[0].total_price}`);
      console.log(`   status:        ${rows[0].status}`);
    } else {
      console.log('❌ No bookings found in database for user', userId);
    }

    console.log('\n' + '='.repeat(60));
    
    if (hasDate && hasTime && hasPrice && parseFloat(hasPrice) > 0) {
      console.log('✅ ALL CHECKS PASSED - Data should display correctly!\n');
    } else {
      console.log('❌ SOME CHECKS FAILED - Data may not display correctly\n');
      console.log('Issues found:');
      if (!hasDate) console.log('  - Date field missing');
      if (!hasTime) console.log('  - Time field missing');
      if (!hasPrice) console.log('  - Price field missing');
      if (hasPrice && parseFloat(hasPrice) === 0) console.log('  - Price is zero');
      console.log('');
    }

    process.exit(0);

  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Error: ${JSON.stringify(error.response.data, null, 2)}`);
    } else {
      console.error(`   ${error.message}`);
    }
    console.log('\n' + '='.repeat(60));
    process.exit(1);
  }
}

testBookingDisplay();
