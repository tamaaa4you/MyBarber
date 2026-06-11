const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');
const { authenticate } = require('../middleware/auth');
const adminController = require('../controllers/admin.controller');

// All analytics routes require authentication AND admin role
router.use(authenticate);
router.use(adminController.requireAdmin);

// Dashboard overview
router.get('/overview', analyticsController.getDashboardOverview);

// User analytics
router.get('/users/growth', analyticsController.getUserGrowth);

// Revenue analytics
router.get('/revenue/trend', analyticsController.getRevenueTrend);

// Product analytics
router.get('/products/top-selling', analyticsController.getTopSellingProducts);

// Barber analytics
router.get('/barbers/performance', analyticsController.getBarberPerformance);

module.exports = router;
