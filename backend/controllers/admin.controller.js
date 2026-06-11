const { Booking, Order, OrderItem, User, Barber, Product, Service } = require('../models');
const { Op } = require('sequelize');
const { sequelize } = require('../config/database');

// Middleware to check if user is admin
exports.requireAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ error: 'Access denied. Admin only.' });
  }
};

// Get all bookings (admin)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        { model: Barber, as: 'barber', attributes: ['id', 'name', 'specialty', 'rating'] }
      ],
      order: [['created_at', 'DESC']],
      raw: false
    });

    console.log(`📊 Admin: Fetched ${bookings.length} bookings`);
    
    // Convert to plain objects and format numbers
    const plainBookings = bookings.map(b => {
      const booking = b.get({ plain: true });
      // Sequelize returns camelCase after .get({ plain: true }) because of aliases
      console.log(`   Booking ${booking.id}: ${booking.bookingDate} ${booking.bookingTime} - Rp ${booking.totalPrice} (type: ${typeof booking.totalPrice})`);
      
      const converted = {
        ...booking,
        // Keep camelCase versions
        totalPrice: parseFloat(booking.totalPrice) || 0,
        totalDuration: booking.totalDuration ? parseInt(booking.totalDuration) : 0,
        // Add snake_case versions for admin panel compatibility
        booking_date: booking.bookingDate,
        booking_time: booking.bookingTime,
        total_price: parseFloat(booking.totalPrice) || 0,
        total_duration: booking.totalDuration ? parseInt(booking.totalDuration) : 0
      };
      
      console.log(`   After conversion: total_price = ${converted.total_price} (type: ${typeof converted.total_price})`);
      
      return converted;
    });
    
    console.log(`\n📤 Sending ${plainBookings.length} bookings to admin`);
    if (plainBookings.length > 0) {
      console.log(`   Sample booking #${plainBookings[0].id}: total_price = ${plainBookings[0].total_price}`);
    }

    res.json({ success: true, bookings: plainBookings });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// Approve booking
exports.approveBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    booking.status = 'confirmed';
    await booking.save();

    res.json({ success: true, message: 'Booking approved', booking });
  } catch (error) {
    console.error('Approve booking error:', error);
    res.status(500).json({ error: 'Failed to approve booking' });
  }
};

// Reject booking
exports.rejectBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking rejected', booking });
  } catch (error) {
    console.error('Reject booking error:', error);
    res.status(500).json({ error: 'Failed to reject booking' });
  }
};

// Complete booking
exports.completeBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({ error: 'Can only complete confirmed bookings' });
    }

    booking.status = 'completed';
    await booking.save();

    res.json({ success: true, message: 'Booking completed', booking });
  } catch (error) {
    console.error('Complete booking error:', error);
    res.status(500).json({ error: 'Failed to complete booking' });
  }
};

// Cancel booking (from confirmed)
exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({ error: 'Can only cancel confirmed bookings' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled', booking });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
};

// Get all orders (admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    console.log(`📊 Admin: Fetched ${orders.length} orders`);

    // Convert totalAmount to number and format dates
    const formattedOrders = orders.map(order => {
      const orderData = order.toJSON();
      
      console.log(`   Order ${orderData.id}: totalAmount = '${orderData.totalAmount}' (${typeof orderData.totalAmount})`);
      const convertedAmount = parseFloat(orderData.totalAmount) || 0;
      console.log(`   Converted to: ${convertedAmount} (${typeof convertedAmount})`);
      
      return {
        ...orderData,
        total_amount: convertedAmount,
        // Add snake_case for order_number for consistency
        order_number: orderData.orderNumber,
        // Add formatted date fields as ISO strings
        date: orderData.createdAt ? new Date(orderData.createdAt).toISOString() : null,
        created_at: orderData.createdAt ? new Date(orderData.createdAt).toISOString() : null,
        updated_at: orderData.updatedAt ? new Date(orderData.updatedAt).toISOString() : null,
        items: orderData.items?.map(item => ({
          ...item,
          price: parseFloat(item.price) || 0,
          subtotal: parseFloat(item.subtotal) || 0
        }))
      };
    });

    console.log(`📤 Admin: Sending ${formattedOrders.length} orders`);
    if (formattedOrders.length > 0) {
      console.log(`   First order #${formattedOrders[0].id}:`);
      console.log(`     - total_amount: ${formattedOrders[0].total_amount} (${typeof formattedOrders[0].total_amount})`);
      console.log(`     - date: ${formattedOrders[0].date}`);
      console.log(`     - created_at: ${formattedOrders[0].created_at}`);
      console.log(`     - createdAt: ${formattedOrders[0].createdAt}`);
    }

    res.json({ 
      success: true, 
      orders: formattedOrders,
      _debug: 'ADMIN_BACKEND_CODE_UPDATED_V3'
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

// Approve order
exports.approveOrder = async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = 'processing';
    await order.save();

    res.json({ success: true, message: 'Order approved', order });
  } catch (error) {
    console.error('Approve order error:', error);
    res.status(500).json({ error: 'Failed to approve order' });
  }
};

// Reject order
exports.rejectOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { id } = req.params;
    
    const order = await Order.findByPk(id, {
      include: [{ model: OrderItem, as: 'items' }],
      transaction
    });
    
    if (!order) {
      await transaction.rollback();
      return res.status(404).json({ error: 'Order not found' });
    }

    // Restore product stock
    for (const item of order.items) {
      const product = await Product.findByPk(item.productId, { transaction });
      if (product) {
        product.stock += item.quantity;
        await product.save({ transaction });
      }
    }

    order.status = 'cancelled';
    await order.save({ transaction });
    
    await transaction.commit();

    res.json({ success: true, message: 'Order rejected', order });
  } catch (error) {
    await transaction.rollback();
    console.error('Reject order error:', error);
    res.status(500).json({ error: 'Failed to reject order' });
  }
};

// Complete order
exports.completeOrder = async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.status !== 'processing') {
      return res.status(400).json({ error: 'Can only complete orders in processing status' });
    }

    order.status = 'completed';
    await order.save();

    res.json({ success: true, message: 'Order completed', order });
  } catch (error) {
    console.error('Complete order error:', error);
    res.status(500).json({ error: 'Failed to complete order' });
  }
};

// Cancel order (from processing)
exports.cancelOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { id } = req.params;
    
    const order = await Order.findByPk(id, {
      include: [{ model: OrderItem, as: 'items' }],
      transaction
    });
    
    if (!order) {
      await transaction.rollback();
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.status !== 'processing') {
      await transaction.rollback();
      return res.status(400).json({ error: 'Can only cancel orders in processing status' });
    }

    // Restore product stock
    for (const item of order.items) {
      const product = await Product.findByPk(item.productId, { transaction });
      if (product) {
        product.stock += item.quantity;
        await product.save({ transaction });
      }
    }

    order.status = 'cancelled';
    await order.save({ transaction });
    
    await transaction.commit();

    res.json({ success: true, message: 'Order cancelled and stock restored', order });
  } catch (error) {
    await transaction.rollback();
    console.error('Cancel order error:', error);
    res.status(500).json({ error: 'Failed to cancel order' });
  }
};

// Get all users (admin)
exports.getAllUsers = async (req, res) => {
  try {
    console.log('📋 Fetching all users...');
    
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      order: [['id', 'DESC']] // Order by ID instead for safety
    });

    console.log(`✅ Found ${users.length} users`);
    
    // Return users as-is, frontend will handle the mapping
    res.json({ success: true, users });
  } catch (error) {
    console.error('❌ Get all users error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      sql: error.sql
    });
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch users',
      message: error.message 
    });
  }
};

// Activate user
exports.activateUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.isActive = true;
    await user.save();

    res.json({ success: true, message: 'User activated', user });
  } catch (error) {
    console.error('Activate user error:', error);
    res.status(500).json({ error: 'Failed to activate user' });
  }
};

// Deactivate user
exports.deactivateUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.isActive = false;
    await user.save();

    res.json({ success: true, message: 'User deactivated', user });
  } catch (error) {
    console.error('Deactivate user error:', error);
    res.status(500).json({ error: 'Failed to deactivate user' });
  }
};

// Get all barbers (admin)
exports.getAllBarbers = async (req, res) => {
  try {
    console.log('📋 Fetching all barbers for admin...');
    
    const barbers = await Barber.findAll({
      order: [['created_at', 'DESC']], // Use snake_case column name
      raw: true // Get plain objects instead of Sequelize instances
    });

    console.log(`✅ Found ${barbers.length} barbers`);

    // Transform barbers to match admin panel expected format
    const transformedBarbers = barbers.map(barber => ({
      id: barber.id,
      name: barber.name,
      specialty: barber.specialty,
      specialization: barber.specialty, // Alias for compatibility
      image: barber.imageUrl,
      photo: barber.imageUrl, // Alias for compatibility
      rating: parseFloat(barber.rating) || 0,
      review_count: barber.reviewCount || 0,
      total_reviews: barber.reviewCount || 0, // Alias for compatibility
      experience_years: barber.experienceYears || 0,
      status: barber.isActive ? 'active' : 'inactive', // Transform boolean to string
      bio: `${barber.experienceYears || 0} years of experience in ${barber.specialty || 'barbering'}`,
      location: barber.location,
      portfolio_images: barber.portfolioImages || [],
      created_at: barber.created_at,
      updated_at: barber.updated_at
    }));

    res.json({ success: true, barbers: transformedBarbers });
  } catch (error) {
    console.error('❌ Get all barbers error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      sql: error.sql
    });
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch barbers',
      message: error.message
    });
  }
};

// Get single barber by ID (admin)
exports.getBarberById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📋 Fetching barber ID: ${id}`);
    
    const barber = await Barber.findByPk(id, { raw: true });

    if (!barber) {
      return res.status(404).json({ 
        success: false,
        error: 'Barber not found' 
      });
    }

    // Transform barber data
    const transformedBarber = {
      id: barber.id,
      name: barber.name,
      specialty: barber.specialty,
      image: barber.imageUrl,
      rating: parseFloat(barber.rating) || 0,
      review_count: barber.reviewCount || 0,
      experience_years: barber.experienceYears || 0,
      status: barber.isActive ? 'active' : 'inactive',
      bio: `${barber.experienceYears || 0} years of experience in ${barber.specialty || 'barbering'}`,
      location: barber.location,
      portfolio_images: barber.portfolioImages || [],
      created_at: barber.created_at,
      updated_at: barber.updated_at
    };

    res.json({ success: true, barber: transformedBarber });
  } catch (error) {
    console.error('❌ Get barber error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch barber',
      message: error.message
    });
  }
};

// Create new barber (admin)
exports.createBarber = async (req, res) => {
  try {
    const { name, specialty, experience_years, location, image } = req.body;
    
    console.log('➕ Creating new barber:', { name, specialty, experience_years });

    // Validation
    if (!name || !specialty) {
      return res.status(400).json({
        success: false,
        error: 'Name and specialty are required'
      });
    }

    const barber = await Barber.create({
      name,
      specialty,
      experienceYears: experience_years || 0,
      location: location || 'Jakarta',
      imageUrl: image || 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      rating: 0,
      reviewCount: 0,
      portfolioImages: [],
      isActive: true
    });

    console.log(`✅ Barber created with ID: ${barber.id}`);

    // Transform response
    const transformedBarber = {
      id: barber.id,
      name: barber.name,
      specialty: barber.specialty,
      image: barber.imageUrl,
      rating: barber.rating,
      review_count: barber.reviewCount,
      experience_years: barber.experienceYears,
      status: 'active',
      location: barber.location,
      created_at: barber.createdAt
    };

    res.status(201).json({ 
      success: true, 
      message: 'Barber created successfully',
      barber: transformedBarber 
    });
  } catch (error) {
    console.error('❌ Create barber error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create barber',
      message: error.message
    });
  }
};

// Update barber (admin)
exports.updateBarber = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, specialty, experience_years, location, image, status } = req.body;
    
    console.log(`📝 Updating barber ID: ${id}`);

    const barber = await Barber.findByPk(id);
    
    if (!barber) {
      return res.status(404).json({ 
        success: false,
        error: 'Barber not found' 
      });
    }

    // Update fields
    if (name) barber.name = name;
    if (specialty) barber.specialty = specialty;
    if (experience_years !== undefined) barber.experienceYears = experience_years;
    if (location) barber.location = location;
    if (image) barber.imageUrl = image;
    if (status) barber.isActive = status === 'active';

    await barber.save();

    console.log(`✅ Barber updated: ${barber.name}`);

    // Transform response
    const transformedBarber = {
      id: barber.id,
      name: barber.name,
      specialty: barber.specialty,
      image: barber.imageUrl,
      rating: barber.rating,
      review_count: barber.reviewCount,
      experience_years: barber.experienceYears,
      status: barber.isActive ? 'active' : 'inactive',
      location: barber.location,
      updated_at: barber.updatedAt
    };

    res.json({ 
      success: true, 
      message: 'Barber updated successfully',
      barber: transformedBarber 
    });
  } catch (error) {
    console.error('❌ Update barber error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update barber',
      message: error.message
    });
  }
};

// Delete barber (admin)
exports.deleteBarber = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`🗑️ Deleting barber ID: ${id}`);

    const barber = await Barber.findByPk(id);
    
    if (!barber) {
      return res.status(404).json({ 
        success: false,
        error: 'Barber not found' 
      });
    }

    await barber.destroy();

    console.log(`✅ Barber deleted: ${barber.name}`);

    res.json({ 
      success: true, 
      message: 'Barber deleted successfully' 
    });
  } catch (error) {
    console.error('❌ Delete barber error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete barber',
      message: error.message
    });
  }
};

// Get all products (admin)
exports.getAllProducts = async (req, res) => {
  try {
    console.log('📦 Fetching all products for admin...');
    
    const products = await Product.findAll({
      order: [['created_at', 'DESC']], // Use snake_case column name
      raw: true // Get plain objects
    });

    console.log(`✅ Found ${products.length} products`);

    // Transform products to match admin panel expected format
    const transformedProducts = products.map(product => ({
      id: product.id,
      name: product.name,
      description: product.description,
      category: product.category,
      price: parseFloat(product.price) || 0,
      sale_price: product.originalPrice ? parseFloat(product.originalPrice) : null,
      stock: product.stock || 0,
      image: product.imageUrl,
      rating: parseFloat(product.rating) || 0,
      is_sale: product.originalPrice && product.originalPrice > product.price,
      is_active: product.isActive,
      is_featured: product.isFeatured,
      created_at: product.created_at,
      updated_at: product.updated_at
    }));

    res.json({ success: true, products: transformedProducts });
  } catch (error) {
    console.error('❌ Get all products error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      sql: error.sql
    });
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch products',
      message: error.message
    });
  }
};

// Get single product by ID (admin)
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📦 Fetching product ID: ${id}`);
    
    const product = await Product.findByPk(id, { raw: true });

    if (!product) {
      return res.status(404).json({ 
        success: false,
        error: 'Product not found' 
      });
    }

    // Transform product data
    const transformedProduct = {
      id: product.id,
      name: product.name,
      description: product.description,
      category: product.category,
      price: parseFloat(product.price) || 0,
      sale_price: product.originalPrice ? parseFloat(product.originalPrice) : null,
      stock: product.stock || 0,
      image: product.imageUrl,
      rating: parseFloat(product.rating) || 0,
      is_sale: product.originalPrice && product.originalPrice > product.price,
      is_active: product.isActive,
      created_at: product.created_at,
      updated_at: product.updated_at
    };

    res.json({ success: true, product: transformedProduct });
  } catch (error) {
    console.error('❌ Get product error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch product',
      message: error.message
    });
  }
};

// Create new product (admin)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, category, price, sale_price, stock, image, is_active } = req.body;
    
    console.log('➕ Creating new product:', { name, category, price, stock });

    // Validation
    if (!name || !category || price === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Name, category, and price are required'
      });
    }

    const product = await Product.create({
      name,
      description: description || '',
      category,
      price: parseFloat(price),
      originalPrice: sale_price ? parseFloat(sale_price) : null,
      stock: stock || 0,
      imageUrl: image || 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=400',
      rating: 0,
      isActive: is_active !== undefined ? is_active : true,
      isFeatured: false
    });

    console.log(`✅ Product created with ID: ${product.id}`);

    // Transform response
    const transformedProduct = {
      id: product.id,
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      sale_price: product.originalPrice,
      stock: product.stock,
      image: product.imageUrl,
      is_active: product.isActive,
      created_at: product.createdAt
    };

    res.status(201).json({ 
      success: true, 
      message: 'Product created successfully',
      product: transformedProduct 
    });
  } catch (error) {
    console.error('❌ Create product error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create product',
      message: error.message
    });
  }
};

// Update product (admin)
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category, price, sale_price, stock, image, is_active } = req.body;
    
    console.log(`📝 Updating product ID: ${id}`);

    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false,
        error: 'Product not found' 
      });
    }

    // Update fields
    if (name) product.name = name;
    if (description !== undefined) product.description = description;
    if (category) product.category = category;
    if (price !== undefined) product.price = parseFloat(price);
    if (sale_price !== undefined) product.originalPrice = sale_price ? parseFloat(sale_price) : null;
    if (stock !== undefined) product.stock = stock;
    if (image) product.imageUrl = image;
    if (is_active !== undefined) product.isActive = is_active;

    await product.save();

    console.log(`✅ Product updated: ${product.name}`);

    // Transform response
    const transformedProduct = {
      id: product.id,
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      sale_price: product.originalPrice,
      stock: product.stock,
      image: product.imageUrl,
      is_active: product.isActive,
      updated_at: product.updatedAt
    };

    res.json({ 
      success: true, 
      message: 'Product updated successfully',
      product: transformedProduct 
    });
  } catch (error) {
    console.error('❌ Update product error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update product',
      message: error.message
    });
  }
};

// Delete product (admin)
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`🗑️ Deleting product ID: ${id}`);

    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false,
        error: 'Product not found' 
      });
    }

    await product.destroy();

    console.log(`✅ Product deleted: ${product.name}`);

    res.json({ 
      success: true, 
      message: 'Product deleted successfully' 
    });
  } catch (error) {
    console.error('❌ Delete product error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete product',
      message: error.message
    });
  }
};

// Dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalBookings,
      totalOrders,
      totalUsers,
      totalBarbers,
      totalProducts,
      pendingBookings,
      pendingOrders
    ] = await Promise.all([
      Booking.count(),
      Order.count(),
      User.count({ where: { role: 'customer' } }),
      Barber.count(),
      Product.count(),
      Booking.count({ where: { status: 'pending' } }),
      Order.count({ where: { status: 'pending' } })
    ]);

    res.json({
      success: true,
      stats: {
        totalBookings,
        totalOrders,
        totalUsers,
        totalBarbers,
        totalProducts,
        pendingBookings,
        pendingOrders
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};
