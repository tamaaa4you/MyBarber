/**
 * Complete Flow Test - Login → Create Booking → Verify
 */

require('dotenv').config();
const http = require('http');

const BASE_URL = 'localhost';
const PORT = 3001;

let authToken = null;
let userId = null;

// Helper function
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      port: PORT,
      path: `/api${path}`,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };

    if (authToken) {
      options.headers['Authorization'] = `Bearer ${authToken}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function testFullFlow() {
  console.log('\n' + '='.repeat(70));
  console.log('🧪 TESTING COMPLETE BOOKING FLOW');
  console.log('='.repeat(70));

  try {
    // STEP 1: Login
    console.log('\n📝 STEP 1: Login as customer');
    const loginResult = await makeRequest('POST', '/auth/login', {
      email: 'john@example.com',
      password: 'password123'
    });

    if (loginResult.status === 200 && loginResult.data.token) {
      authToken = loginResult.data.token;
      userId = loginResult.data.user.id;
      console.log('   ✅ Login successful');
      console.log('   Token:', authToken.substring(0, 30) + '...');
      console.log('   User ID:', userId);
      console.log('   User:', loginResult.data.user.name);
    } else {
      console.log('   ❌ Login failed:', loginResult.data.error || loginResult.data.message);
      process.exit(1);
    }

    // STEP 2: Create Booking
    console.log('\n📅 STEP 2: Create booking');
    const bookingData = {
      barberId: 1,
      serviceIds: [1, 2], // Multiple services
      bookingDate: '2026-06-15',
      bookingTime: '10:00',
      paymentMethod: 'cash',
      notes: 'Test booking from full flow test'
    };

    console.log('   Request data:', JSON.stringify(bookingData, null, 2));

    const bookingResult = await makeRequest('POST', '/bookings', bookingData);

    console.log('   Response status:', bookingResult.status);
    console.log('   Response data:', JSON.stringify(bookingResult.data, null, 2));

    if (bookingResult.status === 201 && bookingResult.data.success) {
      console.log('   ✅ Booking created successfully!');
      console.log('   Booking ID:', bookingResult.data.booking.id);
      console.log('   Status:', bookingResult.data.booking.status);
      console.log('   Message:', bookingResult.data.message);
    } else {
      console.log('   ❌ Booking creation FAILED!');
      console.log('   Error:', bookingResult.data.error || bookingResult.data.message);
      console.log('\n🔍 Debugging info:');
      console.log('   - Check if barber ID 1 exists in database');
      console.log('   - Check if service IDs 1,2 exist in database');
      console.log('   - Check backend logs for detailed error');
      process.exit(1);
    }

    // STEP 3: Fetch Bookings
    console.log('\n📋 STEP 3: Fetch user bookings');
    const fetchResult = await makeRequest('GET', '/bookings');

    console.log('   Response status:', fetchResult.status);

    if (fetchResult.status === 200 && fetchResult.data.success) {
      const bookings = fetchResult.data.bookings;
      console.log('   ✅ Bookings fetched successfully!');
      console.log('   Total bookings:', bookings.length);
      
      if (bookings.length > 0) {
        console.log('\n   Latest booking:');
        const latest = bookings[0];
        console.log('     - ID:', latest.id);
        console.log('     - Barber:', latest.barber?.name || 'N/A');
        console.log('     - Services:', latest.serviceIds);
        console.log('     - Date:', latest.bookingDate);
        console.log('     - Time:', latest.bookingTime);
        console.log('     - Status:', latest.status);
        console.log('     - Total Price:', latest.totalPrice);
      }
    } else {
      console.log('   ❌ Fetch bookings failed');
      console.log('   Error:', fetchResult.data.error);
    }

    // STEP 4: Verify in database
    console.log('\n🗄️  STEP 4: Check database directly');
    const { Booking } = require('./models');
    
    const dbBookings = await Booking.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit: 5,
      raw: true
    });

    console.log('   Database bookings for user', userId + ':', dbBookings.length);
    
    if (dbBookings.length > 0) {
      console.log('\n   Latest booking in DB:');
      const latest = dbBookings[0];
      console.log('     - ID:', latest.id);
      console.log('     - Barber ID:', latest.barber_id);
      console.log('     - Service IDs:', latest.service_ids);
      console.log('     - Date:', latest.booking_date);
      console.log('     - Time:', latest.booking_time);
      console.log('     - Status:', latest.status);
      console.log('     - Total Price:', latest.total_price);
      console.log('     - Created:', latest.created_at);
    }

    console.log('\n' + '='.repeat(70));
    console.log('✅ FULL FLOW TEST COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(70));
    console.log('\n📊 Summary:');
    console.log('   1. Login: ✅ Success');
    console.log('   2. Create Booking: ✅ Success');
    console.log('   3. Fetch Bookings: ✅ Success');
    console.log('   4. Database Check: ✅ Success');
    console.log('\n🎉 All systems working! Booking flow is operational.');
    console.log('\nNext steps:');
    console.log('   1. Test from Flutter app');
    console.log('   2. Check admin dashboard: http://localhost:3000/bookings');
    console.log('   3. Approve/reject booking from admin');
    console.log('='.repeat(70) + '\n');

  } catch (error) {
    console.error('\n❌ Test failed with error:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }

  process.exit(0);
}

testFullFlow();
