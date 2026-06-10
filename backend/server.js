require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const { sequelize } = require('./config/database');
const { validateEnv, printEnvInfo } = require('./config/env-validator');
const { apiLimiter, authLimiter, bookingLimiter, orderLimiter } = require('./middleware/rateLimiter');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const Logger = require('./utils/logger');

// Validate environment variables
if (!validateEnv()) {
  process.exit(1);
}

// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const barberRoutes = require('./routes/barber.routes');
const serviceRoutes = require('./routes/service.routes');
const bookingRoutes = require('./routes/booking.routes');
const productRoutes = require('./routes/product.routes');
const orderRoutes = require('./routes/order.routes');
const adminRoutes = require('./routes/admin.routes');
const analyticsRoutes = require('./routes/analytics.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
// Configure helmet with relaxed CORS for development
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginOpenerPolicy: { policy: "unsafe-none" },
  crossOriginEmbedderPolicy: false
}));

// Configure CORS to allow all origins in development
app.use(cors({
  origin: process.env.CORS_ORIGIN === '*' ? '*' : process.env.CORS_ORIGIN?.split(','),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Apply rate limiting
app.use('/api', apiLimiter);

// Static files
app.use('/uploads', express.static('uploads'));
app.use('/admin', express.static('public/admin'));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    uptime: process.uptime()
  });
});

// API Routes with specific rate limiters
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/barbers', barberRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingLimiter, bookingRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderLimiter, orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

// Database connection and server start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    Logger.success('Database connected successfully');
    
    // Don't sync in development - use existing MySQL schema
    Logger.info('Using existing MySQL database schema');
    
    app.listen(PORT, () => {
      console.log('\n' + '='.repeat(50));
      Logger.success(`Server running on port ${PORT}`);
      printEnvInfo();
      Logger.info(`API: http://localhost:${PORT}/api`);
      Logger.info(`Health: http://localhost:${PORT}/health`);
      Logger.info(`Admin Panel: http://localhost:${PORT}/admin`);
      console.log('='.repeat(50) + '\n');
      
      // Signal PM2 that app is ready
      if (process.send) {
        process.send('ready');
      }
    });
  } catch (error) {
    Logger.error('Unable to start server:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  Logger.info('Shutting down gracefully...');
  await sequelize.close();
  Logger.success('Database connection closed');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  Logger.info('SIGTERM received, shutting down...');
  await sequelize.close();
  Logger.success('Database connection closed');
  process.exit(0);
});

startServer();

module.exports = app;
