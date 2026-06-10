const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Barber = sequelize.define('Barber', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  specialty: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  imageUrl: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'image_url'
  },
  rating: {
    type: DataTypes.DECIMAL(2, 1),
    defaultValue: 0.0,
    validate: {
      min: 0,
      max: 5
    }
  },
  reviewCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'review_count'
  },
  experienceYears: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'experience_years'
  },
  location: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  portfolioImages: {
    type: DataTypes.JSON,
    allowNull: true,
    field: 'portfolio_images'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'barbers',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Barber;
