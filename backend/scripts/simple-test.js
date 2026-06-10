const http = require('http');

function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3001,
      path: `/api${path}`,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk.toString()));
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({ status: res.statusCode, data: response });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function test() {
  try {
    console.log('═══════════════════════════════════════════════');
    console.log('   🧪 Quick Backend API Test');
    console.log('═══════════════════════════════════════════════\n');

    // Test 1: Login
    console.log('🔐 Test 1: Login');
    const loginResult = await makeRequest('POST', '/auth/login', {
      email: 'mg@gmail.com',
      password: 'mong123'
    });

    if (loginResult.status !== 200 || !loginResult.data.token) {
      console.log('❌ Login failed:', loginResult.data);
      process.exit(1);
    }

    const token = loginResult.data.token;
    console.log('✅ Login successful');
    console.log(`   Token: ${token.substring(0, 30)}...\n`);

    // Test 2: Fetch Bookings
    console.log('📡 Test 2: Fetch Bookings');
    const bookingsResult = await makeRequest('GET', '/bookings', null, token);

    if (bookingsResult.status !== 200) {
      console.log('❌ Failed to fetch bookings:', bookingsResult.data);
      process.exit(1);
    }

    const bookings = bookingsResult.data.bookings || [];
    console.log(`✅ Found ${bookings.length} booking(s)`);
    bookings.forEach((b, i) => {
      console.log(`   ${i + 1}. ID: ${b.id}, Date: ${b.bookingDate}, Status: ${b.status}`);
    });
    console.log('');

    // Test 3: Fetch Orders
    console.log('📡 Test 3: Fetch Orders');
    const ordersResult = await makeRequest('GET', '/orders', null, token);

    if (ordersResult.status !== 200) {
      console.log('❌ Failed to fetch orders:', ordersResult.data);
      process.exit(1);
    }

    const orders = ordersResult.data.orders || [];
    console.log(`✅ Found ${orders.length} order(s)`);
    orders.forEach((o, i) => {
      console.log(`   ${i + 1}. Number: ${o.orderNumber}, Total: Rp ${o.totalAmount}, Status: ${o.status}`);
    });
    console.log('');

    // Test 4: Second Login (Simulate Logout/Login)
    console.log('🔄 Test 4: Second Login (Simulating Logout/Login)');
    const login2Result = await makeRequest('POST', '/auth/login', {
      email: 'mg@gmail.com',
      password: 'mong123'
    });

    if (login2Result.status !== 200 || !login2Result.data.token) {
      console.log('❌ Second login failed:', login2Result.data);
      process.exit(1);
    }

    const token2 = login2Result.data.token;
    console.log('✅ Second login successful\n');

    // Test 5: Fetch Bookings Again
    console.log('📡 Test 5: Fetch Bookings Again (After Re-login)');
    const bookings2Result = await makeRequest('GET', '/bookings', null, token2);

    if (bookings2Result.status !== 200) {
      console.log('❌ Failed to fetch bookings:', bookings2Result.data);
      process.exit(1);
    }

    const bookings2 = bookings2Result.data.bookings || [];
    console.log(`✅ Found ${bookings2.length} booking(s)`);

    // Test 6: Fetch Orders Again
    console.log('📡 Test 6: Fetch Orders Again (After Re-login)');
    const orders2Result = await makeRequest('GET', '/orders', null, token2);

    if (orders2Result.status !== 200) {
      console.log('❌ Failed to fetch orders:', orders2Result.data);
      process.exit(1);
    }

    const orders2 = orders2Result.data.orders || [];
    console.log(`✅ Found ${orders2.length} order(s)\n`);

    // Verify Persistence
    console.log('═══════════════════════════════════════════════');
    console.log('   📊 Persistence Verification');
    console.log('═══════════════════════════════════════════════');

    const bookingsMatch = bookings.length === bookings2.length;
    const ordersMatch = orders.length === orders2.length;

    console.log(`   Bookings: ${bookings.length} → ${bookings2.length} ${bookingsMatch ? '✅' : '❌'}`);
    console.log(`   Orders: ${orders.length} → ${orders2.length} ${ordersMatch ? '✅' : '❌'}`);

    if (bookingsMatch && ordersMatch) {
      console.log('\n   🎉 HISTORY PERSISTENCE VERIFIED!');
      console.log('   Data persists correctly after logout/login\n');
    } else {
      console.log('\n   ⚠️  Data count mismatch detected\n');
    }

    console.log('═══════════════════════════════════════════════\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

test();
