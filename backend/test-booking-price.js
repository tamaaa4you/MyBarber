require('dotenv').config();
const { sequelize } = require('./config/database');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('🔍 Checking booking prices in database...\n');
    
    const [results] = await sequelize.query(`
      SELECT 
        id, 
        user_id, 
        barber_id, 
        booking_date, 
        booking_time, 
        total_price, 
        total_duration, 
        status 
      FROM bookings 
      ORDER BY id DESC 
      LIMIT 10
    `);
    
    console.log(`Found ${results.length} bookings:\n`);
    
    results.forEach(b => {
      console.log(`📅 Booking #${b.id}`);
      console.log(`   Date: ${b.booking_date}`);
      console.log(`   Time: ${b.booking_time}`);
      console.log(`   Price: Rp ${b.total_price} (type: ${typeof b.total_price})`);
      console.log(`   Duration: ${b.total_duration} minutes`);
      console.log(`   Status: ${b.status}`);
      console.log('');
    });
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
})();
