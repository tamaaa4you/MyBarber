/**
 * Generate Auto-Login URL for Admin
 * This script logs in as admin and generates an auto-login URL with JWT token
 */

const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api';

async function generateAutoLoginUrl() {
  try {
    console.log('\n🔐 Generating Admin Auto-Login URL...\n');
    
    // Login as admin
    const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'admin@mybarber.id',
      password: 'admin123'
    });

    if (!loginRes.data.success) {
      console.error('❌ Login failed:', loginRes.data.error);
      return;
    }

    const token = loginRes.data.token;
    const user = loginRes.data.user;

    console.log('✅ Login successful!');
    console.log(`   User: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Role: ${user.role}`);
    console.log('');
    
    // Generate auto-login URL
    const autoLoginUrl = `http://localhost:3001/admin/?jwt=${token}`;
    
    console.log('🔗 AUTO-LOGIN URL:');
    console.log('━'.repeat(80));
    console.log(autoLoginUrl);
    console.log('━'.repeat(80));
    console.log('');
    console.log('📋 Instructions:');
    console.log('   1. Copy the URL above');
    console.log('   2. Paste it in your browser');
    console.log('   3. Admin dashboard will open automatically');
    console.log('   4. No manual login required! 🎉');
    console.log('');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', error.response.data);
    }
    if (error.code) {
      console.error('   Code:', error.code);
    }
    if (error.cause) {
      console.error('   Cause:', error.cause);
    }
    console.error('');
    console.error('💡 Troubleshooting:');
    console.error('   1. Pastikan backend running: cd backend && npm start');
    console.error('   2. Check port 3001 available');
    console.error('   3. Verify admin user exists in database');
    console.error('');
  }
}

generateAutoLoginUrl();
