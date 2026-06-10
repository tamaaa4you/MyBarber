const axios = require('axios');

async function generateTestUrl() {
  const loginRes = await axios.post('http://localhost:3001/api/auth/login', {
    email: 'admin@mybarber.id',
    password: 'admin123'
  });
  
  const url = `http://localhost:3000/auto-login?jwt=${loginRes.data.token}`;
  
  console.log('\n========================================');
  console.log('TEST AUTO-LOGIN MANUALLY');
  console.log('========================================\n');
  console.log('Copy this URL and paste in your browser:\n');
  console.log(url);
  console.log('\n========================================\n');
  console.log('Expected result:');
  console.log('1. Browser shows "Memverifikasi Token..."');
  console.log('2. Then shows "Login Berhasil!"');
  console.log('3. Redirects to dashboard');
  console.log('4. Dashboard loads with admin data\n');
}

generateTestUrl().catch(err => console.error('Error:', err.message));
