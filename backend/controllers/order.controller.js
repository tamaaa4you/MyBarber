const { Order, OrderItem, Product, User } = require('../models');
const { sequelize } = require('../config/database');

const generateOrderNumber = () => {
  const timestamp = Date.now().toString().slice(-7);
  return `ORD-${timestamp}`;
};

exports.createOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { items, shippingAddress, paymentMethod, notes } = req.body;
    const userId = req.user.id;

    if (!items || items.length === 0) {
      await transaction.rollback();
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    // Calculate total and validate products
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      
      if (!product) {
        await transaction.rollback();
        return res.status(404).json({ error: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        await transaction.rollback();
        return res.status(400).json({ error: `Insufficient stock for ${product.name}` });
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        subtotal
      });

      // Update stock
      product.stock -= item.quantity;
      await product.save({ transaction });
    }

    // Create order with pending status (requires admin approval)
    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      userId,
      totalAmount,
      paymentMethod,
      shippingAddress,
      notes,
      status: 'pending' // ✅ NEW: Start with pending status, requires admin approval
    }, { transaction });

    // Create order items
    for (const item of orderItems) {
      await OrderItem.create({
        orderId: order.id,
        ...item
      }, { transaction });
    }

    await transaction.commit();

    // Fetch complete order data
    const completeOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Pesanan berhasil dibuat. Menunggu persetujuan admin.',
      order: completeOrder
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status } = req.query;

    console.log(`📡 Fetching orders for user ID: ${userId}`);

    const where = { userId };
    if (status) {
      where.status = status;
    }

    const orders = await Order.findAll({
      where,
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    console.log(`✅ Found ${orders.length} orders for user ${userId}`);

    // Convert totalAmount to number and format dates
    const formattedOrders = orders.map(order => {
      const orderData = order.toJSON();
      
      // Debug: Log original values with CORRECT field names
      console.log(`   Order ${orderData.id}: totalAmount = '${orderData.totalAmount}' (${typeof orderData.totalAmount})`);
      const convertedAmount = parseFloat(orderData.totalAmount) || 0;
      console.log(`   Converted to: ${convertedAmount} (${typeof convertedAmount})`);
      
      return {
        ...orderData,
        total_amount: convertedAmount,  // Add snake_case version for consistency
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
    console.log(`📤 Sending response with ${formattedOrders.length} orders`);
    if (formattedOrders.length > 0) {
      console.log(`   First order #${formattedOrders[0].id}:`);
      console.log(`     - order_number: ${formattedOrders[0].order_number || formattedOrders[0].orderNumber}`);
      console.log(`     - total_amount: ${formattedOrders[0].total_amount} (${typeof formattedOrders[0].total_amount})`);
      console.log(`     - date: ${formattedOrders[0].date}`);
      console.log(`     - created_at: ${formattedOrders[0].created_at}`);
      console.log(`     - createdAt: ${formattedOrders[0].createdAt}`);
    }

    res.json({ 
      success: true,
      orders: formattedOrders,
      _debug: 'BACKEND_CODE_UPDATED_V3' // Updated marker
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders', details: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await Order.findOne({
      where: { id, userId },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }]
        }
      ]
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status;
    await order.save();

    res.json({
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
};

exports.cancelOrder = async (req, res) => {
  const transaction = await sequelize.transaction();
  
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await Order.findOne({
      where: { id, userId },
      include: [{ model: OrderItem, as: 'items' }]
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
      const product = await Product.findByPk(item.productId);
      if (product) {
        product.stock += item.quantity;
        await product.save({ transaction });
      }
    }

    order.status = 'cancelled';
    await order.save({ transaction });

    await transaction.commit();

    res.json({
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Cancel order error:', error);
    res.status(500).json({ error: 'Failed to cancel order' });
  }
};
