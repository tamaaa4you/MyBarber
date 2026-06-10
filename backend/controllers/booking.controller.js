const { Booking, Barber, Service, User } = require('../models');
const { Op } = require('sequelize');

exports.createBooking = async (req, res) => {
  try {
    const { barberId, serviceIds, bookingDate, bookingTime, paymentMethod, notes } = req.body;
    const userId = req.user.id;

    console.log('📝 Creating booking with data:', { barberId, serviceIds, bookingDate, bookingTime, userId });

    // Validate required fields
    if (!barberId || !serviceIds || !bookingDate || !bookingTime) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Validate barber
    const barber = await Barber.findByPk(barberId);
    if (!barber) {
      return res.status(404).json({ error: 'Barber not found' });
    }

    // Parse service IDs (can be array or comma-separated string)
    let serviceIdArray;
    if (Array.isArray(serviceIds)) {
      serviceIdArray = serviceIds.map(id => parseInt(id));
    } else if (typeof serviceIds === 'string' && serviceIds.trim()) {
      serviceIdArray = serviceIds.split(',').map(id => parseInt(id.trim()));
    } else {
      return res.status(400).json({ error: 'Invalid serviceIds format' });
    }
    
    // Validate services and calculate total
    let totalPrice = 0;
    let totalDuration = 0;
    
    for (const serviceId of serviceIdArray) {
      const service = await Service.findByPk(serviceId);
      if (!service) {
        return res.status(404).json({ error: `Service ${serviceId} not found` });
      }
      totalPrice += parseFloat(service.price);
      totalDuration += service.durationMinutes || 30; // Default 30 minutes
    }

    // Check if time slot is available
    const existingBooking = await Booking.findOne({
      where: {
        barberId,
        bookingDate,
        bookingTime,
        status: { [Op.in]: ['pending', 'confirmed'] }
      }
    });

    if (existingBooking) {
      return res.status(400).json({ error: 'Time slot not available' });
    }

    // Create booking with multiple services
    const booking = await Booking.create({
      userId,
      barberId,
      serviceIds: serviceIdArray.join(','), // Store as comma-separated string
      bookingDate,
      bookingTime,
      totalPrice,
      totalDuration,
      paymentMethod: paymentMethod || 'cash',
      notes,
      status: 'pending' // ✅ NEW: Start with pending status, requires admin approval
    });

    // Fetch complete booking data
    const completeBooking = await Booking.findByPk(booking.id, {
      include: [
        { model: Barber, as: 'barber' },
        { model: User, as: 'user' }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Booking berhasil dibuat. Menunggu persetujuan admin.',
      booking: completeBooking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const { status } = req.query;

    console.log(`📡 Fetching bookings for user ID: ${userId}`);

    const where = { userId };
    if (status) {
      where.status = status;
    }

    const bookings = await Booking.findAll({
      where,
      include: [
        { model: Barber, as: 'barber' }
      ],
      order: [['booking_date', 'DESC'], ['booking_time', 'DESC']],
      raw: false // Important: keep Sequelize instance for proper serialization
    });

    console.log(`✅ Found ${bookings.length} bookings for user ${userId}`);
    
    // Convert to plain objects to ensure proper JSON serialization
    const plainBookings = bookings.map(b => {
      const booking = b.get({ plain: true });
      console.log(`📊 Booking ${booking.id}: date=${booking.booking_date}, time=${booking.booking_time}, price=${booking.total_price}`);
      return booking;
    });

    res.json({ 
      success: true,
      bookings: plainBookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings', details: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const booking = await Booking.findOne({
      where: { id, userId },
      include: [
        { model: Barber, as: 'barber' }
      ]
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const booking = await Booking.findOne({
      where: { id, userId }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.status === 'cancelled' || booking.status === 'completed') {
      return res.status(400).json({ error: 'Cannot cancel this booking' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      message: 'Booking cancelled successfully',
      booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
};

exports.completeBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByPk(id);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    booking.status = 'completed';
    await booking.save();

    res.json({
      message: 'Booking completed successfully',
      booking
    });
  } catch (error) {
    console.error('Complete booking error:', error);
    res.status(500).json({ error: 'Failed to complete booking' });
  }
};

exports.rateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, review } = req.body;
    const userId = req.user.id;

    const booking = await Booking.findOne({
      where: { id, userId }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({ error: 'Can only rate completed bookings' });
    }

    booking.rating = rating;
    booking.review = review;
    await booking.save();

    res.json({
      message: 'Rating submitted successfully',
      booking
    });
  } catch (error) {
    console.error('Rate booking error:', error);
    res.status(500).json({ error: 'Failed to submit rating' });
  }
};
