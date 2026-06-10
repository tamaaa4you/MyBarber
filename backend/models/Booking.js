const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
    references: {
      model: 'users',
      key: 'id'
    }
  },
  barberId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'barber_id',
    references: {
      model: 'barbers',
      key: 'id'
    }
  },
  serviceIds: {
    type: DataTypes.TEXT,
    allowNull: false,
    field: 'service_ids',
    comment: 'Comma-separated service IDs'
  },
  bookingDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    field: 'booking_date'
  },
  bookingTime: {
    type: DataTypes.TIME,
    allowNull: false,
    field: 'booking_time'
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'),
    defaultValue: 'confirmed'
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'total_price'
  },
  totalDuration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'total_duration',
    comment: 'Total duration in minutes'
  },
  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'payment_method'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1,
      max: 5
    }
  },
  review: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'bookings',
  underscored: true,
  indexes: [
    {
      fields: ['user_id']
    },
    {
      fields: ['barber_id']
    },
    {
      fields: ['booking_date']
    },
    {
      fields: ['status']
    }
  ]
});

module.exports = Booking;
