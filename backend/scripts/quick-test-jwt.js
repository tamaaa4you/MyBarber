const axios = require('axios');

async function testAuthMe() {
  try {
    // First login
    const loginRes = await axios.post('http://localhost:3001/api/auth/login', {
      email: 'admin@mybarber.id',
      password: 'admin123'
    });
    
    console.log('✓ Login successful');
    console.log('Token:', loginRes.data.token.substring(0, 50) + '...');
    
    // Test /auth/me endpoint
    const meRes = await axios.get('http://localhost:3001/api/auth/me', {
      headers: { Authorization: `Bearer ${loginRes.data.token}` }
    });
    
    console.log('✓ /auth/me successful');
    console.log('User:', meRes.data.user.name, '- Role:', meRes.data.user.role);
    
    // Test auto-login URL format
    const autoLoginUrl = `http://localhost:3000/auto-login?jwt=${loginRes.data.token}`;
    console.log('\n✓ Auto-login URL ready:');
    console.log(autoLoginUrl.substring(0, 80) + '...');
    console.log('\n✅ Backend ready! Copy URL above and test in browser manually.');
    console.log('✅ Or restart Flutter app and login as admin.');
    
  } catch (error) {
    console.error('✗ Error:', error.response?.data || error.message);
  }
}

testAuthMe();
