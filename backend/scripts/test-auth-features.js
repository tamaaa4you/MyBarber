/**
 * Test Script for Authentication Features
 * Tests: Google Sign-In, Forgot Password, Reset Password
 */

const http = require('http');

const BASE_URL = 'http://localhost:3001';
const API_BASE = `${BASE_URL}/api/auth`;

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

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, API_BASE);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const req = http.request(url, options, (res) => {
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

async function testGoogleSignIn() {
  log('\n📱 Testing Google Sign-In...', 'cyan');
  
  try {
    const testData = {
      email: 'testgoogle@gmail.com',
      name: 'Test Google User',
      googleId: '1234567890',
      photoUrl: 'https://lh3.googleusercontent.com/a/default-user',
    };

    log(`   Sending: ${JSON.stringify(testData, null, 2)}`, 'blue');
    
    const response = await makeRequest('POST', '/google-signin', testData);
    
    if (response.status === 200 && response.data.success) {
      log('   ✅ Google Sign-In successful!', 'green');
      log(`   Token: ${response.data.token.substring(0, 20)}...`, 'blue');
      log(`   User: ${response.data.user.name} (${response.data.user.email})`, 'blue');
      return response.data;
    } else {
      log(`   ❌ Failed: ${JSON.stringify(response.data)}`, 'red');
      return null;
    }
  } catch (error) {
    log(`   ❌ Error: ${error.message}`, 'red');
    return null;
  }
}

async function testForgotPassword() {
  log('\n🔑 Testing Forgot Password...', 'cyan');
  
  try {
    const testData = {
      email: 'mg@gmail.com', // Existing user
    };

    log(`   Sending: ${JSON.stringify(testData, null, 2)}`, 'blue');
    
    const response = await makeRequest('POST', '/forgot-password', testData);
    
    if (response.status === 200 && response.data.success) {
      log('   ✅ Forgot Password successful!', 'green');
      log(`   Message: ${response.data.message}`, 'blue');
      
      if (response.data.resetToken) {
        log(`   Reset Token: ${response.data.resetToken.substring(0, 30)}...`, 'yellow');
        log(`   Reset Link: ${response.data.resetLink}`, 'yellow');
        return response.data.resetToken;
      }
      return null;
    } else {
      log(`   ❌ Failed: ${JSON.stringify(response.data)}`, 'red');
      return null;
    }
  } catch (error) {
    log(`   ❌ Error: ${error.message}`, 'red');
    return null;
  }
}

async function testResetPassword(resetToken) {
  log('\n🔄 Testing Reset Password...', 'cyan');
  
  if (!resetToken) {
    log('   ⚠️  No reset token available, skipping test', 'yellow');
    return false;
  }

  try {
    const testData = {
      token: resetToken,
      newPassword: 'newpassword123',
    };

    log(`   Using token: ${resetToken.substring(0, 30)}...`, 'blue');
    log(`   New password: ${testData.newPassword}`, 'blue');
    
    const response = await makeRequest('POST', '/reset-password', testData);
    
    if (response.status === 200 && response.data.success) {
      log('   ✅ Reset Password successful!', 'green');
      log(`   Message: ${response.data.message}`, 'blue');
      return true;
    } else {
      log(`   ❌ Failed: ${JSON.stringify(response.data)}`, 'red');
      return false;
    }
  } catch (error) {
    log(`   ❌ Error: ${error.message}`, 'red');
    return false;
  }
}

async function testLoginWithNewPassword() {
  log('\n🔐 Testing Login with New Password...', 'cyan');
  
  try {
    const testData = {
      email: 'mg@gmail.com',
      password: 'newpassword123',
    };

    log(`   Attempting login with new password...`, 'blue');
    
    const response = await makeRequest('POST', '/login', testData);
    
    if (response.status === 200 && response.data.success) {
      log('   ✅ Login successful with new password!', 'green');
      log(`   User: ${response.data.user.name}`, 'blue');
      return true;
    } else {
      log(`   ❌ Failed: ${JSON.stringify(response.data)}`, 'red');
      return false;
    }
  } catch (error) {
    log(`   ❌ Error: ${error.message}`, 'red');
    return false;
  }
}

async function testResetBackToOriginal() {
  log('\n🔄 Resetting password back to original...', 'cyan');
  
  try {
    // First, request forgot password again
    const forgotResponse = await makeRequest('POST', '/forgot-password', {
      email: 'mg@gmail.com',
    });

    if (!forgotResponse.data.resetToken) {
      log('   ⚠️  Could not get reset token', 'yellow');
      return false;
    }

    // Reset to original password
    const resetResponse = await makeRequest('POST', '/reset-password', {
      token: forgotResponse.data.resetToken,
      newPassword: 'mong123', // Original password
    });

    if (resetResponse.status === 200 && resetResponse.data.success) {
      log('   ✅ Password reset back to original!', 'green');
      return true;
    } else {
      log('   ❌ Failed to reset back', 'red');
      return false;
    }
  } catch (error) {
    log(`   ❌ Error: ${error.message}`, 'red');
    return false;
  }
}

async function runAllTests() {
  log('═══════════════════════════════════════════════', 'cyan');
  log('   🧪 Authentication Features Test Suite', 'cyan');
  log('═══════════════════════════════════════════════', 'cyan');
  log(`   Base URL: ${BASE_URL}`, 'blue');
  log(`   API Base: ${API_BASE}`, 'blue');
  
  const results = {
    googleSignIn: false,
    forgotPassword: false,
    resetPassword: false,
    loginWithNewPassword: false,
    resetBack: false,
  };

  // Test 1: Google Sign-In
  const googleResult = await testGoogleSignIn();
  results.googleSignIn = !!googleResult;

  // Test 2: Forgot Password
  const resetToken = await testForgotPassword();
  results.forgotPassword = !!resetToken;

  // Test 3: Reset Password
  if (resetToken) {
    results.resetPassword = await testResetPassword(resetToken);
    
    // Test 4: Login with new password
    if (results.resetPassword) {
      results.loginWithNewPassword = await testLoginWithNewPassword();
      
      // Test 5: Reset back to original
      results.resetBack = await testResetBackToOriginal();
    }
  }

  // Summary
  log('\n═══════════════════════════════════════════════', 'cyan');
  log('   📊 Test Results Summary', 'cyan');
  log('═══════════════════════════════════════════════', 'cyan');
  
  const total = Object.keys(results).length;
  const passed = Object.values(results).filter(Boolean).length;
  
  Object.entries(results).forEach(([test, passed]) => {
    const icon = passed ? '✅' : '❌';
    const color = passed ? 'green' : 'red';
    const testName = test.replace(/([A-Z])/g, ' $1').trim();
    log(`   ${icon} ${testName}`, color);
  });
  
  log('\n───────────────────────────────────────────────', 'cyan');
  log(`   Total: ${passed}/${total} tests passed`, passed === total ? 'green' : 'yellow');
  log('═══════════════════════════════════════════════\n', 'cyan');

  process.exit(passed === total ? 0 : 1);
}

// Check if server is running
async function checkServer() {
  try {
    await makeRequest('GET', '/login');
    return true;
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
    await runAllTests();
  } else {
    process.exit(1);
  }
})();
