const axios = require('axios');

const BASE_URL = 'http://localhost:3001/api';

async function test() {
  try {
    console.log('🔐 Testing login...');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'mg@gmail.com',
      password: 'mong123'
    });
    
    console.log('✅ Login successful');
    const token = loginResponse.data.token;
    console.log(`Token: ${token.substring(0, 30)}...`);
    
    console.log('\n📡 Fetching bookings...');
    const bookingsResponse = await axios.get(`${BASE_URL}/bookings`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log(`✅ Found ${bookingsResponse.data.bookings.length} booking(s)`);
    
    console.log('\n📡 Fetching orders...');
    const ordersResponse = await axios.get(`${BASE_URL}/orders`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log(`✅ Found ${ordersResponse.data.orders.length} order(s)`);
    
    console.log('\n🎉 All tests passed!');
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    process.exit(1);
  }
}

test();
