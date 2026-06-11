/**
 * Test Number Formatting
 */

// Simulate MySQL DECIMAL return value
const mysqlDecimal = '142000.00';

console.log('Original value:', mysqlDecimal);
console.log('Type:', typeof mysqlDecimal);

const parsed = parseFloat(mysqlDecimal);
console.log('\nParsed with parseFloat:', parsed);
console.log('Type:', typeof parsed);

const jsonString = JSON.stringify({ total_amount: parsed });
console.log('\nJSON stringified:', jsonString);

const jsonParsed = JSON.parse(jsonString);
console.log('JSON parsed back:', jsonParsed);
console.log('total_amount:', jsonParsed.total_amount, '(type:', typeof jsonParsed.total_amount + ')');

// Test with actual object like Sequelize returns
const orderData = {
  id: 1,
  order_number: 'ORD-123',
  total_amount: '142000.00',
  status: 'pending'
};

console.log('\n--- Simulating Sequelize return ---');
console.log('Original:', orderData);

const formatted = {
  ...orderData,
  total_amount: parseFloat(orderData.total_amount) || 0
};

console.log('Formatted:', formatted);
console.log('total_amount type:', typeof formatted.total_amount);

const responseJson = JSON.stringify({ success: true, orders: [formatted] });
console.log('\nJSON response:', responseJson);
