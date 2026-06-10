/**
 * Complete API Endpoint Tester
 * 
 * This script tests all major API endpoints to ensure they're working correctly
 * with the Next.js admin dashboard.
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api';
let adminToken = '';

// Colors for console output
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

async function testEndpoint(name, method, url, data = null, requiresAuth = false) {
  try {
    const config = {
      method,
      url: `${API_BASE_URL}${url}`,
      headers: {}
    };

    if (requiresAuth && adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }

    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    
    if (response.data && (response.data.success !== false)) {
      log(`  ✓ ${name}`, 'green');
      return true;
    } else {
      log(`  ✗ ${name}: ${response.data?.error || 'Failed'}`, 'red');
      return false;
    }
  } catch (error) {
    log(`  ✗ ${name}: ${error.response?.data?.error || error.message}`, 'red');
    return false;
  }
}

async function runTests() {
  log('\n🧪 Testing MyBarber API Endpoints', 'cyan');
  log('=' .repeat(60), 'cyan');
  
  let totalTests = 0;
  let passedTests = 0;

  // Test 1: Auth - Login
  log('\n📌 Authentication Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  try {
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'admin@mybarber.id',
      password: 'admin123'
    });
    
    if (loginResponse.data.success && loginResponse.data.token) {
      adminToken = loginResponse.data.token;
      log('  ✓ POST /auth/login', 'green');
      passedTests++;
    }
    totalTests++;
  } catch (error) {
    log(`  ✗ POST /auth/login: ${error.response?.data?.error || error.message}`, 'red');
    totalTests++;
    log('\n⚠️  Cannot proceed without admin token. Make sure backend is running.', 'yellow');
    return;
  }

  // Test 2: Analytics Endpoints
  log('\n📌 Analytics Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const analyticsTests = [
    ['GET /analytics/overview?period=30', 'GET', '/analytics/overview?period=30'],
    ['GET /analytics/revenue/trend?days=7', 'GET', '/analytics/revenue/trend?days=7'],
    ['GET /analytics/users/growth', 'GET', '/analytics/users/growth'],
    ['GET /analytics/bookings/stats', 'GET', '/analytics/bookings/stats'],
    ['GET /analytics/orders/stats', 'GET', '/analytics/orders/stats'],
    ['GET /analytics/products/top-selling', 'GET', '/analytics/products/top-selling'],
    ['GET /analytics/barbers/performance', 'GET', '/analytics/barbers/performance'],
  ];

  for (const [name, method, url] of analyticsTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Test 3: Users Endpoints
  log('\n📌 Users Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const usersTests = [
    ['GET /users', 'GET', '/users?page=1&limit=10'],
    ['GET /users?search=admin', 'GET', '/users?search=admin'],
    ['GET /users?role=admin', 'GET', '/users?role=admin'],
  ];

  for (const [name, method, url] of usersTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Test 4: Barbers Endpoints
  log('\n📌 Barbers Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const barbersTests = [
    ['GET /barbers', 'GET', '/barbers'],
  ];

  for (const [name, method, url] of barbersTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Test 5: Services Endpoints
  log('\n📌 Services Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const servicesTests = [
    ['GET /services', 'GET', '/services'],
  ];

  for (const [name, method, url] of servicesTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Test 6: Bookings Endpoints
  log('\n📌 Bookings Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const bookingsTests = [
    ['GET /bookings', 'GET', '/bookings?page=1&limit=10'],
    ['GET /bookings?status=pending', 'GET', '/bookings?status=pending'],
    ['GET /bookings?status=confirmed', 'GET', '/bookings?status=confirmed'],
  ];

  for (const [name, method, url] of bookingsTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Test 7: Orders Endpoints
  log('\n📌 Orders Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const ordersTests = [
    ['GET /orders', 'GET', '/orders?page=1&limit=10'],
    ['GET /orders?status=pending', 'GET', '/orders?status=pending'],
  ];

  for (const [name, method, url] of ordersTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Test 8: Products Endpoints
  log('\n📌 Products Tests', 'blue');
  log('-'.repeat(60), 'blue');
  
  const productsTests = [
    ['GET /products', 'GET', '/products?page=1&limit=10'],
    ['GET /products?stock_alert=true', 'GET', '/products?stock_alert=true'],
  ];

  for (const [name, method, url] of productsTests) {
    totalTests++;
    if (await testEndpoint(name, method, url, null, true)) {
      passedTests++;
    }
  }

  // Summary
  log('\n' + '='.repeat(60), 'cyan');
  const percentage = ((passedTests / totalTests) * 100).toFixed(1);
  
  if (passedTests === totalTests) {
    log(`🎉 ALL TESTS PASSED! (${passedTests}/${totalTests} - ${percentage}%)`, 'green');
  } else if (passedTests > totalTests * 0.8) {
    log(`⚠️  MOST TESTS PASSED (${passedTests}/${totalTests} - ${percentage}%)`, 'yellow');
    log(`Failed: ${totalTests - passedTests} tests`, 'yellow');
  } else {
    log(`❌ MANY TESTS FAILED (${passedTests}/${totalTests} - ${percentage}%)`, 'red');
    log(`Failed: ${totalTests - passedTests} tests`, 'red');
  }
  
  log('='.repeat(60) + '\n', 'cyan');

  // Next steps
  if (passedTests === totalTests) {
    log('✅ API is fully functional!', 'green');
    log('✅ All endpoints are ready for Next.js dashboard', 'green');
    log('\n📖 Next Steps:', 'cyan');
    log('1. Open http://localhost:3000', 'cyan');
    log('2. Login with: admin@mybarber.id / admin123', 'cyan');
    log('3. Explore the dashboard and all features\n', 'cyan');
  } else {
    log('\n⚠️  Some endpoints failed. Check:', 'yellow');
    log('1. Backend is running: cd backend && npm run dev', 'yellow');
    log('2. Database is accessible', 'yellow');
    log('3. MySQL mybarber_db has data\n', 'yellow');
  }

  return passedTests === totalTests;
}

// Run tests
if (require.main === module) {
  runTests().then(success => {
    process.exit(success ? 0 : 1);
  }).catch(error => {
    log(`\n❌ Test suite error: ${error.message}`, 'red');
    process.exit(1);
  });
}

module.exports = runTests;
