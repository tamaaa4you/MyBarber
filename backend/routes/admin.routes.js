const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticate } = require('../middleware/auth');

// All admin routes require authentication AND admin role
router.use(authenticate);
router.use(adminController.requireAdmin);

// Dashboard stats
router.get('/stats', adminController.getDashboardStats);

// Bookings management
router.get('/bookings', adminController.getAllBookings);
router.put('/bookings/:id/approve', adminController.approveBooking);
router.put('/bookings/:id/reject', adminController.rejectBooking);
router.put('/bookings/:id/complete', adminController.completeBooking);
router.put('/bookings/:id/cancel', adminController.cancelBooking);

// Orders management
router.get('/orders', adminController.getAllOrders);
router.put('/orders/:id/approve', adminController.approveOrder);
router.put('/orders/:id/reject', adminController.rejectOrder);
router.put('/orders/:id/complete', adminController.completeOrder);
router.put('/orders/:id/cancel', adminController.cancelOrder);

// Users management
router.get('/users', adminController.getAllUsers);
router.put('/users/:id/activate', adminController.activateUser);
router.put('/users/:id/deactivate', adminController.deactivateUser);

// Barbers management
router.get('/barbers', adminController.getAllBarbers);
router.get('/barbers/:id', adminController.getBarberById);
router.post('/barbers', adminController.createBarber);
router.put('/barbers/:id', adminController.updateBarber);
router.delete('/barbers/:id', adminController.deleteBarber);

// Products management
router.get('/products', adminController.getAllProducts);
router.get('/products/:id', adminController.getProductById);
router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);

// Services management
const serviceController = require('../controllers/service.controller');
router.get('/services', serviceController.getAllServices);
router.get('/services/:id', serviceController.getServiceById);
router.post('/services', serviceController.createService);
router.put('/services/:id', serviceController.updateService);
router.delete('/services/:id', serviceController.deleteService);

module.exports = router;
