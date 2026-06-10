const { sequelize } = require('../config/database');
const { Booking, Order, OrderItem, User, Barber, Product, Service } = require('../models');
const { QueryTypes } = require('sequelize');

// Dashboard Overview - Total stats
exports.getOverview = async (req, res) => {
  try {
    const { period = '30' } = req.query; // days
    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(period));

    // Total counts
    const [totals] = await sequelize.query(`
      SELECT
        (SELECT COUNT(*) FROM users WHERE role='customer') as total_users,
        (SELECT COUNT(*) FROM barbers) as total_barbers,
        (SELECT COUNT(*) FROM bookings) as total_bookings,
        (SELECT COUNT(*) FROM orders) as total_orders,
        (SELECT COUNT(*) FROM products) as total_products,
        (SELECT COUNT(*) FROM services) as total_services
    `);

    // Period stats
    const [periodStats] = await sequelize.query(`
      SELECT
        (SELECT COUNT(*) FROM users WHERE role='customer' AND created_at >= :date) as new_users,
        (SELECT COUNT(*) FROM bookings WHERE created_at >= :date) as new_bookings,
        (SELECT COUNT(*) FROM orders WHERE created_at >= :date) as new_orders,
        (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE status IN ('confirmed','processing','shipped','completed') AND created_at >= :date) as period_revenue,
        (SELECT COALESCE(SUM(total_price), 0) FROM bookings WHERE status IN ('confirmed','completed') AND created_at >= :date) as booking_revenue
    `, {
      replacements: { date: daysAgo },
      type: QueryTypes.SELECT
    });

    // Status breakdown
    const [bookingStatus] = await sequelize.query(`
      SELECT 
        SUM(CASE WHEN status='pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status='confirmed' THEN 1 ELSE 0 END) as confirmed,
        SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status='cancelled' THEN 1 ELSE 0 END) as cancelled
      FROM bookings
    `);

    const [orderStatus] = await sequelize.query(`
      SELECT 
        SUM(CASE WHEN status='pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status='processing' THEN 1 ELSE 0 END) as processing,
        SUM(CASE WHEN status='shipped' THEN 1 ELSE 0 END) as shipped,
        SUM(CASE WHEN status='completed' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN status='cancelled' THEN 1 ELSE 0 END) as cancelled
      FROM orders
    `);

    res.json({
      success: true,
      data: {
        totals: totals[0] || {},
        period: {
          days: parseInt(period),
          new_users: periodStats[0]?.new_users || 0,
          new_bookings: periodStats[0]?.new_bookings || 0,
          new_orders: periodStats[0]?.new_orders || 0,
          period_revenue: parseFloat(periodStats[0]?.period_revenue || 0),
          booking_revenue: parseFloat(periodStats[0]?.booking_revenue || 0),
          total_revenue: parseFloat(periodStats[0]?.period_revenue || 0) + parseFloat(periodStats[0]?.booking_revenue || 0)
        },
        status: {
          bookings: bookingStatus[0] || {},
          orders: orderStatus[0] || {}
        }
      }
    });
  } catch (error) {
    console.error('Get overview error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch overview' });
  }
};

// Revenue Analytics
exports.getRevenue = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    
    const [revenue] = await sequelize.query(`
      SELECT 
        COALESCE(SUM(CASE WHEN o.status IN ('confirmed','processing','shipped','completed') THEN o.total_amount ELSE 0 END), 0) as order_revenue,
        COALESCE(SUM(CASE WHEN b.status IN ('confirmed','completed') THEN b.total_price ELSE 0 END), 0) as booking_revenue,
        COUNT(DISTINCT CASE WHEN o.status IN ('confirmed','processing','shipped','completed') THEN o.id END) as total_orders,
        COUNT(DISTINCT CASE WHEN b.status IN ('confirmed','completed') THEN b.id END) as total_bookings
      FROM orders o
      LEFT JOIN bookings b ON DATE(o.created_at) = DATE(b.created_at)
      WHERE 
        (:start_date IS NULL OR o.created_at >= :start_date)
        AND (:end_date IS NULL OR o.created_at <= :end_date)
    `, {
      replacements: { start_date: start_date || null, end_date: end_date || null },
      type: QueryTypes.SELECT
    });

    const data = revenue[0];
    data.total_revenue = parseFloat(data.order_revenue) + parseFloat(data.booking_revenue);

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get revenue error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch revenue' });
  }
};

// Revenue Trend (daily for last 30 days)
exports.getRevenueTrend = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const [trend] = await sequelize.query(`
      SELECT 
        DATE(created_at) as date,
        COALESCE(SUM(CASE WHEN status IN ('confirmed','processing','shipped','completed') THEN total_amount ELSE 0 END), 0) as revenue
      FROM orders
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL :days DAY)
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `, {
      replacements: { days: parseInt(days) },
      type: QueryTypes.SELECT
    });

    res.json({ success: true, data: trend });
  } catch (error) {
    console.error('Get revenue trend error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch revenue trend' });
  }
};

// User Growth
exports.getUserGrowth = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const [growth] = await sequelize.query(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as new_users
      FROM users
      WHERE role='customer' AND created_at >= DATE_SUB(CURDATE(), INTERVAL :days DAY)
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `, {
      replacements: { days: parseInt(days) },
      type: QueryTypes.SELECT
    });

    res.json({ success: true, data: growth });
  } catch (error) {
    console.error('Get user growth error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch user growth' });
  }
};

// User Demographics
exports.getUserDemographics = async (req, res) => {
  try {
    const [demographics] = await sequelize.query(`
      SELECT 
        role,
        status,
        COUNT(*) as count
      FROM users
      GROUP BY role, status
    `);

    res.json({ success: true, data: demographics });
  } catch (error) {
    console.error('Get demographics error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch demographics' });
  }
};

// Booking Statistics
exports.getBookingStats = async (req, res) => {
  try {
    const [stats] = await sequelize.query(`
      SELECT 
        status,
        COUNT(*) as count,
        COALESCE(SUM(total_price), 0) as total_revenue
      FROM bookings
      GROUP BY status
    `);

    res.json({ success: true, data: stats });
  } catch (error) {
    console.error('Get booking stats error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch booking stats' });
  }
};

// Booking Trend
exports.getBookingTrend = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const [trend] = await sequelize.query(`
      SELECT 
        DATE(booking_date) as date,
        COUNT(*) as bookings,
        COALESCE(SUM(total_price), 0) as revenue
      FROM bookings
      WHERE booking_date >= DATE_SUB(CURDATE(), INTERVAL :days DAY)
      GROUP BY DATE(booking_date)
      ORDER BY date ASC
    `, {
      replacements: { days: parseInt(days) },
      type: QueryTypes.SELECT
    });

    res.json({ success: true, data: trend });
  } catch (error) {
    console.error('Get booking trend error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch booking trend' });
  }
};

// Bookings by Barber
exports.getBookingsByBarber = async (req, res) => {
  try {
    const [data] = await sequelize.query(`
      SELECT 
        b.id,
        b.name,
        COUNT(bk.id) as total_bookings,
        COALESCE(SUM(bk.total_price), 0) as total_revenue,
        AVG(b.rating) as avg_rating
      FROM barbers b
      LEFT JOIN bookings bk ON b.id = bk.barber_id
      GROUP BY b.id, b.name
      ORDER BY total_bookings DESC
    `);

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get bookings by barber error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch bookings by barber' });
  }
};

// Bookings by Service
exports.getBookingsByService = async (req, res) => {
  try {
    // Note: service_ids is stored as comma-separated string
    const [data] = await sequelize.query(`
      SELECT 
        s.id,
        s.name,
        s.price,
        COUNT(b.id) as booking_count
      FROM services s
      LEFT JOIN bookings b ON FIND_IN_SET(s.id, b.service_ids) > 0
      GROUP BY s.id, s.name, s.price
      ORDER BY booking_count DESC
    `);

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get bookings by service error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch bookings by service' });
  }
};

// Order Statistics
exports.getOrderStats = async (req, res) => {
  try {
    const [stats] = await sequelize.query(`
      SELECT 
        status,
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total_revenue
      FROM orders
      GROUP BY status
    `);

    res.json({ success: true, data: stats });
  } catch (error) {
    console.error('Get order stats error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch order stats' });
  }
};

// Order Trend
exports.getOrderTrend = async (req, res) => {
  try {
    const { days = 30 } = req.query;

    const [trend] = await sequelize.query(`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as orders,
        COALESCE(SUM(total_amount), 0) as revenue
      FROM orders
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL :days DAY)
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `, {
      replacements: { days: parseInt(days) },
      type: QueryTypes.SELECT
    });

    res.json({ success: true, data: trend });
  } catch (error) {
    console.error('Get order trend error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch order trend' });
  }
};

// Orders by Product
exports.getOrdersByProduct = async (req, res) => {
  try {
    const [data] = await sequelize.query(`
      SELECT 
        p.id,
        p.name,
        p.category,
        COALESCE(SUM(oi.quantity), 0) as total_sold,
        COALESCE(SUM(oi.subtotal), 0) as total_revenue
      FROM products p
      LEFT JOIN order_items oi ON p.id = oi.product_id
      GROUP BY p.id, p.name, p.category
      ORDER BY total_sold DESC
    `);

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get orders by product error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch orders by product' });
  }
};

// Top Selling Products
exports.getTopSellingProducts = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const [data] = await sequelize.query(`
      SELECT 
        p.id,
        p.name,
        p.category,
        p.price,
        p.stock,
        COALESCE(SUM(oi.quantity), 0) as total_sold,
        COALESCE(SUM(oi.subtotal), 0) as total_revenue
      FROM products p
      LEFT JOIN order_items oi ON p.id = oi.product_id
      GROUP BY p.id, p.name, p.category, p.price, p.stock
      ORDER BY total_sold DESC
      LIMIT :limit
    `, {
      replacements: { limit: parseInt(limit) },
      type: QueryTypes.SELECT
    });

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get top selling products error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch top selling products' });
  }
};

// Low Stock Products
exports.getLowStockProducts = async (req, res) => {
  try {
    const { threshold = 10 } = req.query;

    const products = await Product.findAll({
      where: sequelize.where(
        sequelize.col('stock'),
        '<=',
        parseInt(threshold)
      ),
      order: [['stock', 'ASC']],
      limit: 20
    });

    res.json({ success: true, data: products });
  } catch (error) {
    console.error('Get low stock products error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch low stock products' });
  }
};

// Barber Performance
exports.getBarberPerformance = async (req, res) => {
  try {
    const [data] = await sequelize.query(`
      SELECT 
        b.id,
        b.name,
        b.specialty,
        b.rating,
        COUNT(bk.id) as total_bookings,
        COALESCE(SUM(bk.total_price), 0) as total_revenue,
        COUNT(CASE WHEN bk.status='completed' THEN 1 END) as completed_bookings,
        COUNT(CASE WHEN bk.status='cancelled' THEN 1 END) as cancelled_bookings
      FROM barbers b
      LEFT JOIN bookings bk ON b.id = bk.barber_id
      WHERE b.status = 'active'
      GROUP BY b.id, b.name, b.specialty, b.rating
      ORDER BY total_revenue DESC
    `);

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get barber performance error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch barber performance' });
  }
};

module.exports = exports;
