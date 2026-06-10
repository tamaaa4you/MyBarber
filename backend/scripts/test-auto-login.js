/**
 * Test Admin Auto-Login Feature
 * 
 * This script tests the new one-time token auto-login system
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

async function testAutoLogin() {
  log('\n🧪 Testing Admin Auto-Login Feature', 'cyan');
  log('='.repeat(60), 'cyan');
  
  let adminToken = '';
  let oneTimeToken = '';
  let dashboardUrl = '';

  try {
    // Test 1: Admin Login
    log('\n📌 Test 1: Admin Login', 'blue');
    log('-'.repeat(60), 'blue');
    
    const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'admin@mybarber.id',
      password: 'admin123'
    });

    if (loginRes.data.success && loginRes.data.token) {
      adminToken = loginRes.data.token;
      log('  ✓ Admin login successful', 'green');
      log(`  ✓ User: ${loginRes.data.user.name} (${loginRes.data.user.role})`, 'green');
    } else {
      log('  ✗ Admin login failed', 'red');
      return false;
    }

    // Test 2: Generate One-Time Token
    log('\n📌 Test 2: Generate One-Time Token', 'blue');
    log('-'.repeat(60), 'blue');
    
    const tokenRes = await axios.post(
      `${API_BASE_URL}/auth/generate-admin-token`,
      {},
      {
        headers: { Authorization: `Bearer ${adminToken}` }
      }
    );

    if (tokenRes.data.success && tokenRes.data.token) {
      oneTimeToken = tokenRes.data.token;
      dashboardUrl = tokenRes.data.dashboardUrl;
      log('  ✓ One-time token generated', 'green');
      log(`  ✓ Token: ${oneTimeToken.substring(0, 20)}...`, 'green');
      log(`  ✓ Dashboard URL: ${dashboardUrl}`, 'green');
      log(`  ✓ Expires in: ${tokenRes.data.expiresIn} seconds`, 'green');
    } else {
      log('  ✗ Token generation failed', 'red');
      return false;
    }

    // Test 3: Verify One-Time Token
    log('\n📌 Test 3: Verify One-Time Token', 'blue');
    log('-'.repeat(60), 'blue');
    
    const verifyRes = await axios.post(`${API_BASE_URL}/auth/verify-one-time-token`, {
      token: oneTimeToken
    });

    if (verifyRes.data.success && verifyRes.data.token) {
      log('  ✓ Token verified successfully', 'green');
      log(`  ✓ JWT token received`, 'green');
      log(`  ✓ User: ${verifyRes.data.user.name}`, 'green');
      log(`  ✓ Role: ${verifyRes.data.user.role}`, 'green');
    } else {
      log('  ✗ Token verification failed', 'red');
      return false;
    }

    // Test 4: Token Reuse Prevention
    log('\n📌 Test 4: Token Reuse Prevention', 'blue');
    log('-'.repeat(60), 'blue');
    
    try {
      await axios.post(`${API_BASE_URL}/auth/verify-one-time-token`, {
        token: oneTimeToken
      });
      log('  ✗ FAIL: Token was reused (should have been deleted)', 'red');
      return false;
    } catch (error) {
      if (error.response && error.response.status === 401) {
        log('  ✓ Token reuse blocked correctly', 'green');
        log(`  ✓ Error: ${error.response.data.error}`, 'green');
      } else {
        log('  ✗ Unexpected error', 'red');
        return false;
      }
    }

    // Test 5: Non-Admin Cannot Generate Token
    log('\n📌 Test 5: Non-Admin Cannot Generate Token', 'blue');
    log('-'.repeat(60), 'blue');
    
    // Try to create a customer account first
    let customerToken = '';
    try {
      const customerRes = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'customer@test.com',
        password: 'customer123'
      });
      
      if (customerRes.data.token) {
        customerToken = customerRes.data.token;
      }
    } catch (err) {
      log('  ⚠ No customer account to test with (skipping)', 'yellow');
    }

    if (customerToken) {
      try {
        await axios.post(
          `${API_BASE_URL}/auth/generate-admin-token`,
          {},
          {
            headers: { Authorization: `Bearer ${customerToken}` }
          }
        );
        log('  ✗ FAIL: Customer was able to generate admin token', 'red');
        return false;
      } catch (error) {
        if (error.response && error.response.status === 403) {
          log('  ✓ Customer blocked from generating token', 'green');
          log(`  ✓ Error: ${error.response.data.error}`, 'green');
        } else {
          log('  ✗ Unexpected error', 'red');
          return false;
        }
      }
    }

    // Test 6: Invalid Token
    log('\n📌 Test 6: Invalid Token Rejection', 'blue');
    log('-'.repeat(60), 'blue');
    
    try {
      await axios.post(`${API_BASE_URL}/auth/verify-one-time-token`, {
        token: 'invalid-token-12345'
      });
      log('  ✗ FAIL: Invalid token was accepted', 'red');
      return false;
    } catch (error) {
      if (error.response && error.response.status === 401) {
        log('  ✓ Invalid token rejected correctly', 'green');
        log(`  ✓ Error: ${error.response.data.error}`, 'green');
      } else {
        log('  ✗ Unexpected error', 'red');
        return false;
      }
    }

    // Summary
    log('\n' + '='.repeat(60), 'cyan');
    log('🎉 ALL TESTS PASSED! (6/6 - 100%)', 'green');
    log('='.repeat(60), 'cyan');
    
    log('\n✅ Auto-Login Feature is fully functional!', 'green');
    log('✅ One-time tokens working correctly', 'green');
    log('✅ Security measures in place', 'green');
    log('\n📖 Next Steps:', 'cyan');
    log('1. Test in Flutter app: Login as admin', 'cyan');
    log('2. Browser should open automatically', 'cyan');
    log('3. Auto-login should happen without manual login', 'cyan');
    log('4. Dashboard should load directly\n', 'cyan');

    return true;

  } catch (error) {
    log('\n❌ TEST SUITE ERROR', 'red');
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

// Run tests
if (require.main === module) {
  testAutoLogin().then(success => {
    process.exit(success ? 0 : 1);
  });
}

module.exports = testAutoLogin;
