/**
 * Test Admin Role in Login Response
 * 
 * This script tests that the admin user login returns the correct role field
 * so that the Flutter app can detect admin users and redirect them to the dashboard.
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api';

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

async function testAdminLogin() {
  log('\n🔐 Testing Admin Login Response', 'cyan');
  log('=====================================\n', 'cyan');

  try {
    // Test 1: Login as admin
    log('Test 1: Admin Login', 'blue');
    log('-------------------', 'blue');
    
    const adminLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'admin@mybarber.id',
      password: 'admin123'
    });

    log('✓ Admin login successful', 'green');
    
    // Check if user object exists
    if (!adminLogin.data.user) {
      log('✗ FAIL: No user object in response', 'red');
      return false;
    }
    log('✓ User object exists', 'green');

    // Check if role field exists
    if (!adminLogin.data.user.role) {
      log('✗ FAIL: No role field in user object', 'red');
      return false;
    }
    log(`✓ Role field exists: "${adminLogin.data.user.role}"`, 'green');

    // Check if role is 'admin'
    if (adminLogin.data.user.role !== 'admin') {
      log(`✗ FAIL: Expected role='admin', got role='${adminLogin.data.user.role}'`, 'red');
      return false;
    }
    log('✓ Role is correctly set to "admin"', 'green');

    // Display user info
    log('\nAdmin User Info:', 'yellow');
    log(JSON.stringify({
      id: adminLogin.data.user.id,
      name: adminLogin.data.user.name,
      email: adminLogin.data.user.email,
      role: adminLogin.data.user.role,
      isActive: adminLogin.data.user.isActive
    }, null, 2), 'yellow');

    log('\n✓ Test 1 PASSED: Admin login returns correct role', 'green');

    // Summary
    log('\n=====================================', 'cyan');
    log('🎉 ALL TESTS PASSED (1/1)', 'green');
    log('=====================================\n', 'cyan');

    log('✅ Admin redirect feature is ready!', 'green');
    log('Flutter app can now detect admin users and redirect to dashboard.\n', 'green');

    return true;

  } catch (error) {
    log('\n❌ TEST FAILED', 'red');
    if (error.response) {
      log(`Status: ${error.response.status}`, 'red');
      log(`Error: ${JSON.stringify(error.response.data, null, 2)}`, 'red');
    } else {
      log(`Error: ${error.message}`, 'red');
    }
    
    if (error.message.includes('ECONNREFUSED')) {
      log('\n⚠️  Backend server is not running!', 'yellow');
      log('Please start the backend server with: cd backend && npm run dev', 'yellow');
    }
    
    return false;
  }
}

// Run the test
if (require.main === module) {
  testAdminLogin().then(success => {
    process.exit(success ? 0 : 1);
  });
}

module.exports = testAdminLogin;
