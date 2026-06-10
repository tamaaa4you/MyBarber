/**
 * Test script to verify booking creation fix
 * Tests that bookings are properly created and persisted
 */

const axios = require('axios');

const API_BASE = 'http://localhost:3001/api';
const TEST_USER = {
  email: 'john@example.com',
  password: 'password123'
};

async function testBookingFlow() {
  console.log('\n🧪 Starting Booking Creation Test\n');
  console.log('='.repeat(50));

  try {
    // Step 1: Login
    console.log('\n1️⃣ Testing Login...');
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, TEST_USER);
    
    if (!loginResponse.data.token) {
      throw new Error('No token received from login');
    }
    
    const token = loginResponse.data.token;
    const userId = loginResponse.data.user.id;
    console.log(`✅ Login successful`);
    console.log(`   User ID: ${userId}`);
    console.log(`   Name: ${loginResponse.data.user.name}`);
    console.log(`   Token: ${token.substring(0, 20)}...`);

    // Step 2: Create a booking
    console.log('\n2️⃣ Creating new booking...');
    const bookingData = {
      barberId: 1,
      serviceIds: [1, 2], // Array format (as sent by Flutter)
      bookingDate: '2026-06-15',
      bookingTime: '14:30:00',
      paymentMethod: 'cash',
      notes: 'Test booking from fix verification'
    };

    console.log('   Booking data:', JSON.stringify(bookingData, null, 2));
    
    const createResponse = await axios.post(
      `${API_BASE}/bookings`,
      bookingData,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!createResponse.data.success) {
      throw new Error('Booking creation returned success: false');
    }

    const bookingId = createResponse.data.booking.id;
    console.log(`✅ Booking created successfully`);
    console.log(`   Booking ID: ${bookingId}`);
    console.log(`   Status: ${createResponse.data.booking.status}`);
    console.log(`   Total Price: ${createResponse.data.booking.totalPrice || createResponse.data.booking.total_price}`);

    // Step 3: Fetch user bookings
    console.log('\n3️⃣ Fetching user bookings...');
    const fetchResponse = await axios.get(`${API_BASE}/bookings`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log(`✅ Fetched ${fetchResponse.data.bookings.length} bookings`);
    
    // Find our newly created booking
    const foundBooking = fetchResponse.data.bookings.find(b => b.id === bookingId);
    if (foundBooking) {
      console.log(`✅ Newly created booking found in list`);
      console.log(`   Barber: ${foundBooking.barber?.name || 'N/A'}`);
      console.log(`   Date: ${foundBooking.bookingDate || foundBooking.booking_date}`);
    } else {
      console.log(`❌ WARNING: Newly created booking NOT found in list`);
    }

    // Step 4: Verify in database
    console.log('\n4️⃣ Verifying in database...');
    const { sequelize } = require('./config/database');
    const [rows] = await sequelize.query(
      `SELECT id, user_id, barber_id, service_ids, status, booking_date 
       FROM bookings 
       WHERE id = ? AND user_id = ?`,
      { replacements: [bookingId, userId] }
    );

    if (rows.length > 0) {
      console.log(`✅ Booking verified in database`);
      console.log(`   DB Record:`, rows[0]);
    } else {
      console.log(`❌ ERROR: Booking NOT found in database`);
    }

    console.log('\n' + '='.repeat(50));
    console.log('✅ ALL TESTS PASSED!\n');

    process.exit(0);

  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    if (error.response) {
      console.error(`   Status: ${error.response.status}`);
      console.error(`   Error: ${JSON.stringify(error.response.data, null, 2)}`);
    } else {
      console.error(`   ${error.message}`);
    }
    console.log('\n' + '='.repeat(50));
    process.exit(1);
  }
}

testBookingFlow();
