const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../controllers/admin.controller');

// All analytics routes require admin authentication
router.use(authenticate);
router.use(requireAdmin);

// Dashboard overview stats
router.get('/overview', analyticsController.getOverview);

// Revenue analytics
router.get('/revenue', analyticsController.getRevenue);
router.get('/revenue/trend', analyticsController.getRevenueTrend);

// User analytics
router.get('/users/growth', analyticsController.getUserGrowth);
router.get('/users/demographics', analyticsController.getUserDemographics);

// Booking analytics
router.get('/bookings/stats', analyticsController.getBookingStats);
router.get('/bookings/trend', analyticsController.getBookingTrend);
router.get('/bookings/by-barber', analyticsController.getBookingsByBarber);
router.get('/bookings/by-service', analyticsController.getBookingsByService);

// Order analytics
router.get('/orders/stats', analyticsController.getOrderStats);
router.get('/orders/trend', analyticsController.getOrderTrend);
router.get('/orders/by-product', analyticsController.getOrdersByProduct);

// Product analytics
router.get('/products/top-selling', analyticsController.getTopSellingProducts);
router.get('/products/low-stock', analyticsController.getLowStockProducts);

// Barber performance
router.get('/barbers/performance', analyticsController.getBarberPerformance);

module.exports = router;
