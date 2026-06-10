/**
 * Test Script untuk Auth API
 * Jalankan: node test-auth.js
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';
const testEmail = `test${Date.now()}@example.com`;
const testPassword = 'password123';

// Helper function untuk HTTP request
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            data: JSON.parse(body)
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: body
          });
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
async function testHealthCheck() {
  console.log('\n🏥 Testing Health Check...');
  try {
    const result = await makeRequest('GET', '/health');
    if (result.status === 200) {
      console.log('✅ Health check passed');
      console.log('   Response:', result.data);
      return true;
    } else {
      console.log('❌ Health check failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Health check error:', error.message);
    return false;
  }
}

async function testRegister() {
  console.log('\n📝 Testing Register...');
  try {
    const result = await makeRequest('POST', '/api/auth/register', {
      name: 'Test User',
      email: testEmail,
      phone: '081234567890',
      password: testPassword
    });
    
    if (result.status === 201 && result.data.success) {
      console.log('✅ Register passed');
      console.log('   User ID:', result.data.user.id);
      console.log('   Email:', result.data.user.email);
      console.log('   Token:', result.data.token.substring(0, 20) + '...');
      return result.data.token;
    } else {
      console.log('❌ Register failed');
      console.log('   Response:', result.data);
      return null;
    }
  } catch (error) {
    console.log('❌ Register error:', error.message);
    return null;
  }
}

async function testLogin() {
  console.log('\n🔐 Testing Login...');
  try {
    const result = await makeRequest('POST', '/api/auth/login', {
      email: testEmail,
      password: testPassword
    });
    
    if (result.status === 200 && result.data.success) {
      console.log('✅ Login passed');
      console.log('   User ID:', result.data.user.id);
      console.log('   Email:', result.data.user.email);
      console.log('   Token:', result.data.token.substring(0, 20) + '...');
      return result.data.token;
    } else {
      console.log('❌ Login failed');
      console.log('   Response:', result.data);
      return null;
    }
  } catch (error) {
    console.log('❌ Login error:', error.message);
    return null;
  }
}

async function testLoginWithWrongPassword() {
  console.log('\n🔐 Testing Login with Wrong Password...');
  try {
    const result = await makeRequest('POST', '/api/auth/login', {
      email: testEmail,
      password: 'wrongpassword'
    });
    
    if (result.status === 401 && !result.data.success) {
      console.log('✅ Wrong password validation passed');
      console.log('   Error:', result.data.error);
      return true;
    } else {
      console.log('❌ Wrong password validation failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Test error:', error.message);
    return false;
  }
}

async function testDuplicateEmail() {
  console.log('\n📝 Testing Duplicate Email...');
  try {
    const result = await makeRequest('POST', '/api/auth/register', {
      name: 'Test User 2',
      email: testEmail, // Same email
      phone: '081234567891',
      password: 'password456'
    });
    
    if (result.status === 400 && !result.data.success) {
      console.log('✅ Duplicate email validation passed');
      console.log('   Error:', result.data.error);
      return true;
    } else {
      console.log('❌ Duplicate email validation failed');
      return false;
    }
  } catch (error) {
    console.log('❌ Test error:', error.message);
    return false;
  }
}

// Run all tests
async function runTests() {
  console.log('='.repeat(50));
  console.log('🧪 MyBarber Auth API Test Suite');
  console.log('='.repeat(50));
  console.log('📧 Test Email:', testEmail);
  console.log('🔑 Test Password:', testPassword);
  
  let passed = 0;
  let failed = 0;

  // Test 1: Health Check
  if (await testHealthCheck()) passed++; else failed++;

  // Test 2: Register
  const registerToken = await testRegister();
  if (registerToken) passed++; else failed++;

  // Test 3: Duplicate Email
  if (await testDuplicateEmail()) passed++; else failed++;

  // Test 4: Login
  const loginToken = await testLogin();
  if (loginToken) passed++; else failed++;

  // Test 5: Wrong Password
  if (await testLoginWithWrongPassword()) passed++; else failed++;

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('📊 Test Summary');
  console.log('='.repeat(50));
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📈 Total: ${passed + failed}`);
  console.log(`🎯 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);
  console.log('='.repeat(50));

  if (failed === 0) {
    console.log('\n🎉 All tests passed! Auth API is working correctly.');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the errors above.');
  }
}

// Check if server is running
console.log('🔍 Checking if server is running...');
makeRequest('GET', '/health')
  .then(() => {
    console.log('✅ Server is running');
    runTests();
  })
  .catch(() => {
    console.log('❌ Server is not running!');
    console.log('💡 Please start the server first: npm start');
    process.exit(1);
  });
