/**
 * Test script for Admin Approval System
 * Tests booking and order approval/rejection flow
 */

const axios = require('axios');

const API_URL = 'http://localhost:3001/api';
let customerToken = '';
let adminToken = '';
let testBookingId = null;
let testOrderId = null;

// ANSI color codes for better output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(emoji, message, color = colors.reset) {
  console.log(`${color}${emoji} ${message}${colors.reset}`);
}

function section(title) {
  console.log('\n' + '='.repeat(60));
  log('📋', title.toUpperCase(), colors.bright + colors.cyan);
  console.log('='.repeat(60));
}

async function loginCustomer() {
  section('Step 1: Customer Login');
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email: 'mg@gmail.com',
      password: 'mong123'
    });
    customerToken = response.data.token;
    log('✅', `Customer logged in: ${response.data.user.name}`, colors.green);
    return true;
  } catch (error) {
    log('❌', `Customer login failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function loginAdmin() {
  section('Step 2: Admin Login');
  try {
    // Try to login with the admin account created by seed
    const response = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@mybarber.id',
      password: 'admin123'
    });
    adminToken = response.data.token;
    log('✅', `Admin logged in: ${response.data.user.name} (${response.data.user.role})`, colors.green);
    return true;
  } catch (error) {
    log('⚠️', 'Admin login failed. Trying with mg@gmail.com...', colors.yellow);
    // Fallback to mg@gmail.com which we set as admin
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email: 'mg@gmail.com',
        password: 'mong123'
      });
      adminToken = response.data.token;
      log('✅', `Admin logged in: ${response.data.user.name} (${response.data.user.role})`, colors.green);
      return true;
    } catch (error2) {
      log('❌', `Admin login failed: ${error2.response?.data?.error || error2.message}`, colors.red);
      return false;
    }
  }
}

async function createBooking() {
  section('Step 3: Customer Creates Booking');
  try {
    // Get first barber and service IDs dynamically
    const barbersRes = await axios.get(`${API_URL}/barbers`);
    const servicesRes = await axios.get(`${API_URL}/services`);
    
    if (!barbersRes.data.barbers || barbersRes.data.barbers.length === 0) {
      log('❌', 'No barbers available in database', colors.red);
      return false;
    }
    
    if (!servicesRes.data.services || servicesRes.data.services.length === 0) {
      log('❌', 'No services available in database', colors.red);
      return false;
    }
    
    const barberId = barbersRes.data.barbers[0].id;
    const serviceId1 = servicesRes.data.services[0].id;
    const serviceId2 = servicesRes.data.services[1]?.id || serviceId1;
    
    const response = await axios.post(`${API_URL}/bookings`, {
      barberId,
      serviceIds: [serviceId1, serviceId2],
      bookingDate: '2026-06-15',
      bookingTime: '14:00',
      paymentMethod: 'cash',
      notes: 'Test booking for approval system'
    }, {
      headers: { Authorization: `Bearer ${customerToken}` }
    });
    
    testBookingId = response.data.booking.id;
    log('✅', `Booking created with ID: ${testBookingId}`, colors.green);
    log('📝', `Status: ${response.data.booking.status}`, colors.blue);
    log('💬', `Message: ${response.data.message}`, colors.cyan);
    return true;
  } catch (error) {
    log('❌', `Create booking failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function viewPendingBookings() {
  section('Step 4: Admin Views Pending Bookings');
  try {
    const response = await axios.get(`${API_URL}/admin/bookings`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    
    const pendingBookings = response.data.bookings.filter(b => b.status === 'pending');
    log('✅', `Found ${pendingBookings.length} pending bookings`, colors.green);
    
    if (pendingBookings.length > 0) {
      const booking = pendingBookings[0];
      log('📋', `Booking #${booking.id} - ${booking.user?.name || 'Unknown'} - Status: ${booking.status}`, colors.blue);
    }
    return true;
  } catch (error) {
    log('❌', `View bookings failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function approveBooking() {
  section('Step 5: Admin Approves Booking');
  try {
    const response = await axios.put(`${API_URL}/admin/bookings/${testBookingId}/approve`, {}, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    
    log('✅', 'Booking approved successfully!', colors.green);
    log('📝', `New Status: ${response.data.booking.status}`, colors.blue);
    return true;
  } catch (error) {
    log('❌', `Approve booking failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function verifyBookingStatus() {
  section('Step 6: Customer Verifies Booking Status');
  try {
    const response = await axios.get(`${API_URL}/bookings`, {
      headers: { Authorization: `Bearer ${customerToken}` }
    });
    
    const booking = response.data.bookings.find(b => b.id === testBookingId);
    if (booking) {
      log('✅', 'Booking found in customer history', colors.green);
      log('📝', `Status: ${booking.status}`, colors.blue);
      
      if (booking.status === 'confirmed') {
        log('🎉', 'SUCCESS: Booking status is now CONFIRMED!', colors.bright + colors.green);
        return true;
      } else {
        log('⚠️', `Expected "confirmed" but got "${booking.status}"`, colors.yellow);
        return false;
      }
    } else {
      log('❌', 'Booking not found in history', colors.red);
      return false;
    }
  } catch (error) {
    log('❌', `Verify status failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function createOrder() {
  section('Step 7: Customer Creates Order');
  try {
    // Get first product ID dynamically
    const productsRes = await axios.get(`${API_URL}/products`);
    
    if (!productsRes.data.products || productsRes.data.products.length === 0) {
      log('❌', 'No products available in database', colors.red);
      return false;
    }
    
    const productId = productsRes.data.products[0].id;
    
    const response = await axios.post(`${API_URL}/orders`, {
      items: [
        { productId, quantity: 2 }
      ],
      shippingAddress: 'Jakarta, Indonesia',
      paymentMethod: 'cash',
      notes: 'Test order for approval system'
    }, {
      headers: { Authorization: `Bearer ${customerToken}` }
    });
    
    testOrderId = response.data.order.id;
    log('✅', `Order created with ID: ${testOrderId}`, colors.green);
    log('📝', `Status: ${response.data.order.status}`, colors.blue);
    log('💬', `Message: ${response.data.message}`, colors.cyan);
    return true;
  } catch (error) {
    log('❌', `Create order failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function viewPendingOrders() {
  section('Step 8: Admin Views Pending Orders');
  try {
    const response = await axios.get(`${API_URL}/admin/orders`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    
    const pendingOrders = response.data.orders.filter(o => o.status === 'pending');
    log('✅', `Found ${pendingOrders.length} pending orders`, colors.green);
    
    if (pendingOrders.length > 0) {
      const order = pendingOrders[0];
      log('📋', `Order ${order.orderNumber} - ${order.user?.name || 'Unknown'} - Status: ${order.status}`, colors.blue);
    }
    return true;
  } catch (error) {
    log('❌', `View orders failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function approveOrder() {
  section('Step 9: Admin Approves Order');
  try {
    const response = await axios.put(`${API_URL}/admin/orders/${testOrderId}/approve`, {}, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    
    log('✅', 'Order approved successfully!', colors.green);
    log('📝', `New Status: ${response.data.order.status}`, colors.blue);
    return true;
  } catch (error) {
    log('❌', `Approve order failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function verifyOrderStatus() {
  section('Step 10: Customer Verifies Order Status');
  try {
    const response = await axios.get(`${API_URL}/orders`, {
      headers: { Authorization: `Bearer ${customerToken}` }
    });
    
    const order = response.data.orders.find(o => o.id === testOrderId);
    if (order) {
      log('✅', 'Order found in customer history', colors.green);
      log('📝', `Status: ${order.status}`, colors.blue);
      
      if (order.status === 'processing') {
        log('🎉', 'SUCCESS: Order status is now PROCESSING!', colors.bright + colors.green);
        return true;
      } else {
        log('⚠️', `Expected "processing" but got "${order.status}"`, colors.yellow);
        return false;
      }
    } else {
      log('❌', 'Order not found in history', colors.red);
      return false;
    }
  } catch (error) {
    log('❌', `Verify status failed: ${error.response?.data?.error || error.message}`, colors.red);
    return false;
  }
}

async function runTests() {
  console.log('\n');
  log('🚀', 'ADMIN APPROVAL SYSTEM - TEST SUITE', colors.bright + colors.cyan);
  console.log('='.repeat(60));
  
  const results = {
    customerLogin: await loginCustomer(),
    adminLogin: await loginAdmin(),
    createBooking: false,
    viewPendingBookings: false,
    approveBooking: false,
    verifyBookingStatus: false,
    createOrder: false,
    viewPendingOrders: false,
    approveOrder: false,
    verifyOrderStatus: false
  };
  
  if (results.customerLogin) {
    results.createBooking = await createBooking();
    
    if (results.createBooking) {
      results.viewPendingBookings = await viewPendingBookings();
      results.approveBooking = await approveBooking();
      results.verifyBookingStatus = await verifyBookingStatus();
    }
    
    results.createOrder = await createOrder();
    
    if (results.createOrder) {
      results.viewPendingOrders = await viewPendingOrders();
      results.approveOrder = await approveOrder();
      results.verifyOrderStatus = await verifyOrderStatus();
    }
  }
  
  // Final Summary
  section('Test Results Summary');
  const passed = Object.values(results).filter(r => r === true).length;
  const total = Object.keys(results).length;
  
  Object.entries(results).forEach(([test, passed]) => {
    const status = passed ? '✅' : '❌';
    const color = passed ? colors.green : colors.red;
    log(status, test, color);
  });
  
  console.log('\n' + '='.repeat(60));
  const successRate = ((passed / total) * 100).toFixed(0);
  const rateColor = successRate >= 80 ? colors.green : successRate >= 50 ? colors.yellow : colors.red;
  log('📊', `Overall: ${passed}/${total} tests passed (${successRate}%)`, colors.bright + rateColor);
  console.log('='.repeat(60) + '\n');
  
  if (passed === total) {
    log('🎉', 'ALL TESTS PASSED! Admin Approval System is working correctly!', colors.bright + colors.green);
  } else if (passed >= total * 0.8) {
    log('⚠️', 'Most tests passed, but some issues found. Check logs above.', colors.yellow);
  } else {
    log('❌', 'Multiple tests failed. Please review the implementation.', colors.red);
  }
}

// Run tests
runTests().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
