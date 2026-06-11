require('dotenv').config();
const { sequelize } = require('../config/database');

async function showTableStructure() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');
    
    console.log('📋 BARBERS TABLE STRUCTURE:');
    console.log('═══════════════════════════════════════');
    const [barberColumns] = await sequelize.query('DESCRIBE barbers');
    barberColumns.forEach(col => {
      console.log(`${col.Field.padEnd(20)} | ${col.Type.padEnd(15)} | ${col.Null} | ${col.Default}`);
    });
    
    console.log('\n📋 PRODUCTS TABLE STRUCTURE:');
    console.log('═══════════════════════════════════════');
    const [productColumns] = await sequelize.query('DESCRIBE products');
    productColumns.forEach(col => {
      console.log(`${col.Field.padEnd(20)} | ${col.Type.padEnd(15)} | ${col.Null} | ${col.Default}`);
    });
    
    console.log('\n📋 SERVICES TABLE STRUCTURE:');
    console.log('═══════════════════════════════════════');
    const [serviceColumns] = await sequelize.query('DESCRIBE services');
    serviceColumns.forEach(col => {
      console.log(`${col.Field.padEnd(20)} | ${col.Type.padEnd(15)} | ${col.Null} | ${col.Default}`);
    });
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

showTableStructure();
