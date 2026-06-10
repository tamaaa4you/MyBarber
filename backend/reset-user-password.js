/**
 * Reset user password
 */

require('dotenv').config();
const bcrypt = require('bcryptjs');
const { User } = require('./models');

async function resetPassword() {
  const email = 'john@example.com';
  const newPassword = 'password123';

  console.log('\n🔄 Resetting password for:', email);

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      console.log('❌ User not found');
      process.exit(1);
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // Update directly in database (bypass model hooks)
    await User.update(
      { password: hashedPassword },
      { where: { email }, individualHooks: false }
    );

    console.log('✅ Password reset successfully!');
    console.log('\n📋 Login credentials:');
    console.log('   Email:', email);
    console.log('   Password:', newPassword);
    console.log('\nTry logging in with these credentials!');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }

  process.exit(0);
}

resetPassword();
