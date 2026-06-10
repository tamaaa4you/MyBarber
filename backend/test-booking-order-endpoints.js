/**
 * Quick Test Script for Booking & Order Endpoints
 * 
 * Usage:
 * 1. Make sure backend is running (npm start)
 * 2. Run: node test-booking-order-endpoints.js
 * 
 * This will test:
 * - Login as customer
 * - Create booking
 * - Fetch bookings
 * - Create order
 * - Fetch orders
 */

const http = require('http');

const BASE_URL = 'localhost';
const PORT = 3001;

// Test user credentials (from seed data)
const TEST_USER = {
  email: 'john@example.com',
  password: 'password123'
};

let authToken = null;
let userId = null;

// Helper function to make HTTP requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      port: PORT,
      path: `/api${path}`,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    // Add auth token if available
    if (authToken) {
      options.headers['Authorization'] = `Bearer ${authToken}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(body);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test functions
async function testLogin() {
  console.log('\n🔐 TEST 1: Login as customer');
  console.log('   Email:', TEST_USER.email);
  
  const result = await makeRequest('POST', '/auth/login', TEST_USER);
  
  if (result.status === 200 && result.data.token) {
    authToken = result.data.token;
    userId = result.data.user.id;
    console.log('   ✅ Login successful');
    console.log('   Token:', authToken.substring(0, 30) + '...');
    console.log('   User ID:', userId);
    return true;
  } else {
    console.log('   ❌ Login failed:', result.data.error || result.data.message);
    return false;
  }
}

async function testCreateBooking() {
  console.log('\n📅 TEST 2: Create booking');
  
  const bookingData = {
    barberId: 1,
    serviceIds: [1, 2], // Multiple services
    bookingDate: '2026-06-15',
    bookingTime: '10:00',
    paymentMethod: 'cash',
    notes: 'Test booking from script'
  };
  
  console.log('   Data:', JSON.stringify(bookingData, null, 2));
  
  const result = await makeRequest('POST', '/bookings', bookingData);
  
  if (result.status === 201 && result.data.success) {
    console.log('   ✅ Booking created successfully');
    console.log('   Booking ID:', result.data.booking.id);
    console.log('   Status:', result.data.booking.status);
    console.log('   Message:', result.data.message);
    return result.data.booking.id;
  } else {
    console.log('   ❌ Create booking failed:', result.data.error || result.data.message);
    return null;
  }
}

async function testFetchBookings() {
  console.log('\n📋 TEST 3: Fetch user bookings');
  
  const result = await makeRequest('GET', '/bookings');
  
  if (result.status === 200 && result.data.success) {
    console.log('   ✅ Bookings fetched successfully');
    console.log('   Count:', result.data.bookings.length);
    if (result.data.bookings.length > 0) {
      console.log('   Latest booking:');
      const latest = result.data.bookings[0];
      console.log('     - ID:', latest.id);
      console.log('     - Barber:', latest.barber?.name || 'N/A');
      console.log('     - Date:', latest.bookingDate);
      console.log('     - Time:', latest.bookingTime);
      console.log('     - Status:', latest.status);
    }
    return true;
  } else {
    console.log('   ❌ Fetch bookings failed:', result.data.error || result.data.message);
    return false;
  }
}

async function testCreateOrder() {
  console.log('\n🛒 TEST 4: Create order');
  
  const orderData = {
    items: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 }
    ],
    shippingAddress: 'Jl. Test No. 123, Jakarta',
    paymentMethod: 'transfer',
    notes: 'Test order from script'
  };
  
  console.log('   Data:', JSON.stringify(orderData, null, 2));
  
  const result = await makeRequest('POST', '/orders', orderData);
  
  if (result.status === 201 && result.data.success) {
    console.log('   ✅ Order created successfully');
    console.log('   Order ID:', result.data.order.id);
    console.log('   Order Number:', result.data.order.orderNumber);
    console.log('   Status:', result.data.order.status);
    console.log('   Total:', 'Rp', result.data.order.totalAmount);
    console.log('   Message:', result.data.message);
    return result.data.order.id;
  } else {
    console.log('   ❌ Create order failed:', result.data.error || result.data.message);
    return null;
  }
}

async function testFetchOrders() {
  console.log('\n📦 TEST 5: Fetch user orders');
  
  const result = await makeRequest('GET', '/orders');
  
  if (result.status === 200 && result.data.success) {
    console.log('   ✅ Orders fetched successfully');
    console.log('   Count:', result.data.orders.length);
    if (result.data.orders.length > 0) {
      console.log('   Latest order:');
      const latest = result.data.orders[0];
      console.log('     - ID:', latest.id);
      console.log('     - Order Number:', latest.orderNumber);
      console.log('     - Status:', latest.status);
      console.log('     - Total:', 'Rp', latest.totalAmount);
      console.log('     - Items:', latest.items?.length || 0);
    }
    return true;
  } else {
    console.log('   ❌ Fetch orders failed:', result.data.error || result.data.message);
    return false;
  }
}

// Run all tests
async function runTests() {
  console.log('='.repeat(60));
  console.log('🧪 TESTING BOOKING & ORDER ENDPOINTS');
  console.log('='.repeat(60));
  console.log('Backend URL:', `http://${BASE_URL}:${PORT}/api`);
  console.log('Test User:', TEST_USER.email);
  console.log('='.repeat(60));

  try {
    // Test 1: Login
    const loginSuccess = await testLogin();
    if (!loginSuccess) {
      console.log('\n❌ Tests aborted: Login failed');
      console.log('   Make sure backend is running and test user exists');
      return;
    }

    // Test 2: Create Booking
    await testCreateBooking();

    // Test 3: Fetch Bookings
    await testFetchBookings();

    // Test 4: Create Order
    await testCreateOrder();

    // Test 5: Fetch Orders
    await testFetchOrders();

    console.log('\n' + '='.repeat(60));
    console.log('✅ ALL TESTS COMPLETED');
    console.log('='.repeat(60));
    console.log('\nNext steps:');
    console.log('1. Check MySQL database:');
    console.log('   SELECT * FROM bookings ORDER BY created_at DESC LIMIT 5;');
    console.log('   SELECT * FROM orders ORDER BY created_at DESC LIMIT 5;');
    console.log('2. Check admin dashboard: http://localhost:3000/bookings');
    console.log('3. Check admin dashboard: http://localhost:3000/orders');
    console.log('='.repeat(60));

  } catch (error) {
    console.error('\n❌ Test error:', error.message);
    console.log('\nTroubleshooting:');
    console.log('- Is backend server running? (npm start)');
    console.log('- Is MySQL running? (XAMPP)');
    console.log('- Does mybarber_db database exist?');
    console.log('- Has seed data been loaded?');
  }
}

// Execute tests
runTests();
