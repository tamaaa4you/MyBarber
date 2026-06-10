/**
 * API Testing Script
 * Run: node scripts/test-api.js
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';
let authToken = '';

// Helper function to make HTTP requests
function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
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

// Test functions
async function testHealthCheck() {
  console.log('\n🔍 Testing Health Check...');
  const result = await makeRequest('GET', '/health');
  console.log(`Status: ${result.status}`);
  console.log('Response:', result.data);
  return result.status === 200;
}

async function testRegister() {
  console.log('\n🔍 Testing Register...');
  const userData = {
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    phone: '+6281234567890',
    password: 'test123'
  };
  
  const result = await makeRequest('POST', '/api/auth/register', userData);
  console.log(`Status: ${result.status}`);
  console.log('Response:', result.data);
  
  if (result.status === 201 && result.data.token) {
    authToken = result.data.token;
    return true;
  }
  return false;
}

async function testLogin() {
  console.log('\n🔍 Testing Login...');
  const credentials = {
    email: 'john@example.com',
    password: 'password123'
  };
  
  const result = await makeRequest('POST', '/api/auth/login', credentials);
  console.log(`Status: ${result.status}`);
  console.log('Response:', result.data);
  
  if (result.status === 200 && result.data.token) {
    authToken = result.data.token;
    return true;
  }
  return false;
}

async function testGetBarbers() {
  console.log('\n🔍 Testing Get Barbers...');
  const result = await makeRequest('GET', '/api/barbers');
  console.log(`Status: ${result.status}`);
  console.log(`Found ${result.data.barbers?.length || 0} barbers`);
  return result.status === 200;
}

async function testGetProducts() {
  console.log('\n🔍 Testing Get Products...');
  const result = await makeRequest('GET', '/api/products');
  console.log(`Status: ${result.status}`);
  console.log(`Found ${result.data.products?.length || 0} products`);
  return result.status === 200;
}

async function testGetServices() {
  console.log('\n🔍 Testing Get Services...');
  const result = await makeRequest('GET', '/api/services');
  console.log(`Status: ${result.status}`);
  console.log(`Found ${result.data.services?.length || 0} services`);
  return result.status === 200;
}

async function testGetProfile() {
  console.log('\n🔍 Testing Get Profile (requires auth)...');
  if (!authToken) {
    console.log('⚠️  No auth token, skipping...');
    return false;
  }
  
  const result = await makeRequest('GET', '/api/users/profile', null, authToken);
  console.log(`Status: ${result.status}`);
  console.log('Response:', result.data);
  return result.status === 200;
}

async function testCreateBooking() {
  console.log('\n🔍 Testing Create Booking (requires auth)...');
  if (!authToken) {
    console.log('⚠️  No auth token, skipping...');
    return false;
  }
  
  const bookingData = {
    barberId: '550e8400-e29b-41d4-a716-446655440001',
    serviceId: '650e8400-e29b-41d4-a716-446655440001',
    bookingDate: '2026-05-25',
    bookingTime: '10:00',
    paymentMethod: 'Credit Card',
    notes: 'Test booking'
  };
  
  const result = await makeRequest('POST', '/api/bookings', bookingData, authToken);
  console.log(`Status: ${result.status}`);
  console.log('Response:', result.data);
  return result.status === 201;
}

// Run all tests
async function runTests() {
  console.log('🚀 Starting API Tests...');
  console.log('='.repeat(50));

  const tests = [
    { name: 'Health Check', fn: testHealthCheck },
    { name: 'Register', fn: testRegister },
    { name: 'Login', fn: testLogin },
    { name: 'Get Barbers', fn: testGetBarbers },
    { name: 'Get Products', fn: testGetProducts },
    { name: 'Get Services', fn: testGetServices },
    { name: 'Get Profile', fn: testGetProfile },
    { name: 'Create Booking', fn: testCreateBooking },
  ];

  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    try {
      const result = await test.fn();
      if (result) {
        console.log(`✅ ${test.name} - PASSED`);
        passed++;
      } else {
        console.log(`❌ ${test.name} - FAILED`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ ${test.name} - ERROR: ${error.message}`);
      failed++;
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`📊 Test Results: ${passed} passed, ${failed} failed`);
  console.log('='.repeat(50));
}

// Run tests
runTests().catch(console.error);
