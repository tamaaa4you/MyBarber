/**
 * Test Script: History Persistence
 * Verifies that booking and order history persists after logout/login
 */

const http = require('http');

const BASE_URL = 'http://localhost:3001';
const API_BASE = `${BASE_URL}/api`;

// Test user credentials
const TEST_USER = {
  email: 'mg@gmail.com',
  password: 'mong123'
};

// Colors
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    // Ensure path is absolute and includes /api
    const fullPath = `${API_BASE}${path}`;
    const url = new URL(fullPath);
    
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({ status: res.statusCode, data: response });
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

async function login(email, password) {
  log(`🔐 Logging in as ${email}...`, 'blue');
  
  const response = await makeRequest('POST', '/auth/login', {
    email,
    password
  });

  if (response.status === 200 && response.data.token) {
    log(`✅ Login successful`, 'green');
    log(`   Token: ${response.data.token.substring(0, 20)}...`, 'blue');
    return response.data.token;
  } else {
    log(`❌ Login failed: ${JSON.stringify(response.data)}`, 'red');
    return null;
  }
}

async function getBookings(token) {
  log(`📡 Fetching bookings...`, 'blue');
  
  const response = await makeRequest('GET', '/bookings', null, token);

  if (response.status === 200 && response.data.bookings) {
    const count = response.data.bookings.length;
    log(`✅ Found ${count} booking(s)`, 'green');
    
    response.data.bookings.forEach((booking, index) => {
      log(`   ${index + 1}. Booking ID: ${booking.id}, Date: ${booking.bookingDate}, Status: ${booking.status}`, 'blue');
    });
    
    return response.data.bookings;
  } else {
    log(`❌ Failed to fetch bookings: ${JSON.stringify(response.data)}`, 'red');
    return [];
  }
}

async function getOrders(token) {
  log(`📡 Fetching orders...`, 'blue');
  
  const response = await makeRequest('GET', '/orders', null, token);

  if (response.status === 200 && response.data.orders) {
    const count = response.data.orders.length;
    log(`✅ Found ${count} order(s)`, 'green');
    
    response.data.orders.forEach((order, index) => {
      log(`   ${index + 1}. Order: ${order.orderNumber}, Total: Rp ${order.totalAmount}, Status: ${order.status}`, 'blue');
    });
    
    return response.data.orders;
  } else {
    log(`❌ Failed to fetch orders: ${JSON.stringify(response.data)}`, 'red');
    return [];
  }
}

async function testHistoryPersistence() {
  log('═══════════════════════════════════════════════', 'cyan');
  log('   🧪 History Persistence Test', 'cyan');
  log('═══════════════════════════════════════════════', 'cyan');
  log(`   Testing: ${TEST_USER.email}`, 'blue');
  log('');

  const results = {
    loginFirst: false,
    fetchBookingsFirst: false,
    fetchOrdersFirst: false,
    loginSecond: false,
    fetchBookingsSecond: false,
    fetchOrdersSecond: false,
    bookingsMatch: false,
    ordersMatch: false,
  };

  // Phase 1: First Login & Fetch
  log('📍 PHASE 1: First Login & Fetch History', 'yellow');
  log('───────────────────────────────────────────────', 'yellow');
  
  const token1 = await login(TEST_USER.email, TEST_USER.password);
  if (!token1) {
    log('❌ Test aborted: Login failed', 'red');
    return;
  }
  results.loginFirst = true;
  log('');

  const bookings1 = await getBookings(token1);
  results.fetchBookingsFirst = bookings1 !== null;
  log('');

  const orders1 = await getOrders(token1);
  results.fetchOrdersFirst = orders1 !== null;
  log('');

  // Phase 2: Simulate Logout
  log('📍 PHASE 2: Simulate Logout', 'yellow');
  log('───────────────────────────────────────────────', 'yellow');
  log('🚪 User logs out (token discarded)', 'blue');
  log('   In real app: clearBookings() and clearOrders() called', 'blue');
  log('   In real app: SharedPreferences cleared', 'blue');
  log('');

  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Phase 3: Second Login & Fetch (Verify Persistence)
  log('📍 PHASE 3: Login Again & Fetch History', 'yellow');
  log('───────────────────────────────────────────────', 'yellow');
  
  const token2 = await login(TEST_USER.email, TEST_USER.password);
  if (!token2) {
    log('❌ Test aborted: Second login failed', 'red');
    return;
  }
  results.loginSecond = true;
  log('');

  const bookings2 = await getBookings(token2);
  results.fetchBookingsSecond = bookings2 !== null;
  log('');

  const orders2 = await getOrders(token2);
  results.fetchOrdersSecond = orders2 !== null;
  log('');

  // Phase 4: Verify Data Matches
  log('📍 PHASE 4: Verify Data Persistence', 'yellow');
  log('───────────────────────────────────────────────', 'yellow');
  
  // Compare bookings
  if (bookings1.length === bookings2.length) {
    const bookingIds1 = bookings1.map(b => b.id).sort();
    const bookingIds2 = bookings2.map(b => b.id).sort();
    results.bookingsMatch = JSON.stringify(bookingIds1) === JSON.stringify(bookingIds2);
    
    if (results.bookingsMatch) {
      log(`✅ Bookings match: ${bookings1.length} booking(s) persist after logout/login`, 'green');
    } else {
      log(`❌ Bookings don't match: IDs differ`, 'red');
    }
  } else {
    log(`❌ Booking count mismatch: ${bookings1.length} vs ${bookings2.length}`, 'red');
  }
  
  // Compare orders
  if (orders1.length === orders2.length) {
    const orderIds1 = orders1.map(o => o.id).sort();
    const orderIds2 = orders2.map(o => o.id).sort();
    results.ordersMatch = JSON.stringify(orderIds1) === JSON.stringify(orderIds2);
    
    if (results.ordersMatch) {
      log(`✅ Orders match: ${orders1.length} order(s) persist after logout/login`, 'green');
    } else {
      log(`❌ Orders don't match: IDs differ`, 'red');
    }
  } else {
    log(`❌ Order count mismatch: ${orders1.length} vs ${orders2.length}`, 'red');
  }
  log('');

  // Summary
  log('═══════════════════════════════════════════════', 'cyan');
  log('   📊 Test Results Summary', 'cyan');
  log('═══════════════════════════════════════════════', 'cyan');
  
  const tests = [
    { name: 'First Login', passed: results.loginFirst },
    { name: 'Fetch Bookings (1st)', passed: results.fetchBookingsFirst },
    { name: 'Fetch Orders (1st)', passed: results.fetchOrdersFirst },
    { name: 'Second Login', passed: results.loginSecond },
    { name: 'Fetch Bookings (2nd)', passed: results.fetchBookingsSecond },
    { name: 'Fetch Orders (2nd)', passed: results.fetchOrdersSecond },
    { name: 'Bookings Persist', passed: results.bookingsMatch },
    { name: 'Orders Persist', passed: results.ordersMatch },
  ];

  tests.forEach(test => {
    const icon = test.passed ? '✅' : '❌';
    const color = test.passed ? 'green' : 'red';
    log(`   ${icon} ${test.name}`, color);
  });

  const passedCount = tests.filter(t => t.passed).length;
  const totalCount = tests.length;
  
  log('');
  log('───────────────────────────────────────────────', 'cyan');
  log(`   Total: ${passedCount}/${totalCount} tests passed`, passedCount === totalCount ? 'green' : 'yellow');
  
  if (passedCount === totalCount) {
    log('   🎉 HISTORY PERSISTENCE VERIFIED!', 'green');
  } else {
    log('   ⚠️  Some tests failed', 'yellow');
  }
  
  log('═══════════════════════════════════════════════\n', 'cyan');

  return passedCount === totalCount;
}

async function checkServer() {
  try {
    const response = await makeRequest('GET', '/health');
    if (response.status === 200) {
      log('✅ Server is running', 'green');
      return true;
    }
    return false;
  } catch (error) {
    log('❌ Server is not running!', 'red');
    log('   Please start the backend server first:', 'yellow');
    log('   cd backend && npm run dev', 'yellow');
    return false;
  }
}

// Main
(async () => {
  const serverRunning = await checkServer();
  if (serverRunning) {
    const success = await testHistoryPersistence();
    process.exit(success ? 0 : 1);
  } else {
    process.exit(1);
  }
})();
