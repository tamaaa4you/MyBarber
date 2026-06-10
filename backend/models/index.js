const User = require('./User');
const Barber = require('./Barber');
const Service = require('./Service');
const Booking = require('./Booking');
const Product = require('./Product');
const { Order, OrderItem } = require('./Order');

// Define associations

// User - Booking (One to Many)
User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Barber - Booking (One to Many)
Barber.hasMany(Booking, { foreignKey: 'barberId', as: 'bookings' });
Booking.belongsTo(Barber, { foreignKey: 'barberId', as: 'barber' });

// NOTE: Booking uses serviceIds (TEXT, comma-separated) to support multiple services
// No direct Service-Booking relationship needed

// User - Order (One to Many)
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Order - OrderItem (One to Many)
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Product - OrderItem (One to Many)
Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

module.exports = {
  User,
  Barber,
  Service,
  Booking,
  Product,
  Order,
  OrderItem
};
