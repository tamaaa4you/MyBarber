const { User, Order, OrderItem, Booking, Product, Barber } = require('../models');
const { Op } = require('sequelize');
const { sequelize } = require('../config/database');

// Get user growth analytics
exports.getUserGrowth = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    // Get daily user registrations
    const userGrowth = await User.findAll({
      attributes: [
        [sequelize.fn('DATE', sequelize.col('created_at')), 'date'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'new_users']
      ],
      where: {
        created_at: {
          [Op.gte]: startDate
        },
        role: 'customer'
      },
      group: [sequelize.fn('DATE', sequelize.col('created_at'))],
      order: [[sequelize.fn('DATE', sequelize.col('created_at')), 'ASC']],
      raw: true
    });
    
    console.log(`📊 User growth: ${userGrowth.length} data points`);
    
    res.json({
      success: true,
      data: userGrowth
    });
  } catch (error) {
    console.error('Get user growth error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user growth data',
      message: error.message
    });
  }
};

// Get revenue trend analytics
exports.getRevenueTrend = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    // Get daily revenue from orders
    const revenueTrend = await Order.findAll({
      attributes: [
        [sequelize.fn('DATE', sequelize.col('created_at')), 'date'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'revenue']
      ],
      where: {
        created_at: {
          [Op.gte]: startDate
        },
        status: {
          [Op.in]: ['completed', 'processing']
        }
      },
      group: [sequelize.fn('DATE', sequelize.col('created_at'))],
      order: [[sequelize.fn('DATE', sequelize.col('created_at')), 'ASC']],
      raw: true
    });
    
    // Parse revenue to float
    const formattedRevenue = revenueTrend.map(item => ({
      date: item.date,
      revenue: parseFloat(item.revenue) || 0
    }));
    
    console.log(`📊 Revenue trend: ${formattedRevenue.length} data points`);
    
    res.json({
      success: true,
      data: formattedRevenue
    });
  } catch (error) {
    console.error('Get revenue trend error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch revenue trend data',
      message: error.message
    });
  }
};

// Get top selling products
exports.getTopSellingProducts = async (req, res) => {
  try {
    const { limit = 5 } = req.query;
    
    // Get top products by total sales
    const topProducts = await OrderItem.findAll({
      attributes: [
        'productId',
        [sequelize.fn('SUM', sequelize.col('quantity')), 'total_sold'],
        [sequelize.fn('SUM', sequelize.col('subtotal')), 'total_revenue']
      ],
      include: [{
        model: Product,
        as: 'product',
        attributes: ['id', 'name', 'category', 'price', 'imageUrl']
      }],
      group: ['productId', 'product.id'],
      order: [[sequelize.fn('SUM', sequelize.col('subtotal')), 'DESC']],
      limit: parseInt(limit),
      raw: false
    });
    
    // Format the data
    const formattedProducts = topProducts.map(item => ({
      id: item.product.id,
      name: item.product.name,
      category: item.product.category,
      price: parseFloat(item.product.price),
      total_sold: parseInt(item.get('total_sold')) || 0,
      total_revenue: parseFloat(item.get('total_revenue')) || 0,
      imageUrl: item.product.imageUrl
    }));
    
    console.log(`📊 Top products: ${formattedProducts.length} items`);
    
    res.json({
      success: true,
      data: formattedProducts
    });
  } catch (error) {
    console.error('Get top selling products error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch top selling products',
      message: error.message
    });
  }
};

// Get barber performance analytics
exports.getBarberPerformance = async (req, res) => {
  try {
    // Get barbers with booking count and revenue
    const barberPerformance = await Barber.findAll({
      attributes: [
        'id',
        'name',
        'specialty',
        'rating',
        'imageUrl',
        [
          sequelize.literal(`(
            SELECT COUNT(*)
            FROM bookings
            WHERE bookings.barberId = Barber.id
            AND bookings.status IN ('confirmed', 'completed')
          )`),
          'total_bookings'
        ],
        [
          sequelize.literal(`(
            SELECT COALESCE(SUM(totalPrice), 0)
            FROM bookings
            WHERE bookings.barberId = Barber.id
            AND bookings.status IN ('confirmed', 'completed')
          )`),
          'total_revenue'
        ]
      ],
      order: [
        [sequelize.literal('total_revenue'), 'DESC'],
        ['rating', 'DESC']
      ],
      raw: true
    });
    
    // Format the data
    const formattedPerformance = barberPerformance.map(barber => ({
      id: barber.id,
      name: barber.name,
      specialty: barber.specialty,
      rating: parseFloat(barber.rating) || 0,
      total_bookings: parseInt(barber.total_bookings) || 0,
      total_revenue: parseFloat(barber.total_revenue) || 0,
      imageUrl: barber.imageUrl
    }));
    
    console.log(`📊 Barber performance: ${formattedPerformance.length} barbers`);
    
    res.json({
      success: true,
      data: formattedPerformance
    });
  } catch (error) {
    console.error('Get barber performance error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch barber performance data',
      message: error.message
    });
  }
};

// Get dashboard overview analytics
exports.getDashboardOverview = async (req, res) => {
  try {
    const { period = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));
    
    // Get total counts
    const [totalUsers, totalBarbers, totalBookings, totalOrders] = await Promise.all([
      User.count({ where: { role: 'customer' } }),
      Barber.count(),
      Booking.count(),
      Order.count()
    ]);
    
    // Get period stats
    const [periodUsers, periodBookings, periodOrders] = await Promise.all([
      User.count({
        where: {
          created_at: { [Op.gte]: startDate },
          role: 'customer'
        }
      }),
      Booking.count({
        where: {
          created_at: { [Op.gte]: startDate }
        }
      }),
      Order.count({
        where: {
          created_at: { [Op.gte]: startDate }
        }
      })
    ]);
    
    // Get period revenue
    const periodRevenue = await Order.sum('totalAmount', {
      where: {
        created_at: { [Op.gte]: startDate },
        status: { [Op.in]: ['completed', 'processing'] }
      }
    });
    
    // Get booking status counts
    const bookingStatusCounts = await Booking.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status'],
      raw: true
    });
    
    // Format booking status
    const bookingStatus = {
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0
    };
    
    bookingStatusCounts.forEach(item => {
      bookingStatus[item.status] = parseInt(item.count);
    });
    
    const overview = {
      totals: {
        total_users: totalUsers,
        total_barbers: totalBarbers,
        total_bookings: totalBookings,
        total_orders: totalOrders
      },
      period: {
        new_users: periodUsers,
        new_bookings: periodBookings,
        new_orders: periodOrders,
        total_revenue: parseFloat(periodRevenue) || 0
      },
      status: {
        bookings: bookingStatus
      }
    };
    
    console.log(`📊 Dashboard overview: ${period} days`);
    
    res.json({
      success: true,
      data: overview
    });
  } catch (error) {
    console.error('Get dashboard overview error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard overview',
      message: error.message
    });
  }
};
