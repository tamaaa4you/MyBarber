const { Barber, Service } = require('../models');

exports.getAllBarbers = async (req, res) => {
  try {
    const { isAvailable } = req.query;
    
    // For customer app, only show active barbers (is_active = 1)
    const where = { isActive: true };
    
    if (isAvailable !== undefined) {
      where.isAvailable = isAvailable === 'true';
    }

    const barbers = await Barber.findAll({
      where,
      order: [['rating', 'DESC'], ['name', 'ASC']]
    });

    // Transform to match Flutter app format
    const transformedBarbers = barbers.map(barber => ({
      id: barber.id,
      name: barber.name,
      specialty: barber.specialty,
      imageUrl: barber.imageUrl,
      rating: parseFloat(barber.rating),
      reviewCount: barber.reviewCount || 0,
      experience: `${barber.experienceYears} Years Experience`,
      location: barber.location || 'Jakarta',
      portfolioImages: barber.portfolioImages || [],
      services: [] // Will be populated from services table if needed
    }));

    res.json({ 
      success: true,
      data: transformedBarbers,
      total: transformedBarbers.length
    });
  } catch (error) {
    console.error('Get barbers error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch barbers',
      message: error.message
    });
  }
};

exports.getBarberById = async (req, res) => {
  try {
    const { id } = req.params;

    const barber = await Barber.findByPk(id);

    if (!barber) {
      return res.status(404).json({ error: 'Barber not found' });
    }

    res.json({ barber });
  } catch (error) {
    console.error('Get barber error:', error);
    res.status(500).json({ error: 'Failed to fetch barber' });
  }
};

exports.getBarberServices = async (req, res) => {
  try {
    const { id } = req.params;

    const barber = await Barber.findByPk(id);
    if (!barber) {
      return res.status(404).json({ error: 'Barber not found' });
    }

    // For now, return all services (can be customized per barber)
    const services = await Service.findAll({
      where: { isActive: true }
    });

    res.json({ services });
  } catch (error) {
    console.error('Get barber services error:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
};

exports.getBarberAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { date } = req.query;

    const barber = await Barber.findByPk(id);
    if (!barber) {
      return res.status(404).json({ error: 'Barber not found' });
    }

    // Return working hours and available time slots
    // This is a simplified version - can be enhanced with actual booking checks
    const timeSlots = [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
      '16:00', '16:30', '17:00'
    ];

    res.json({
      workingHours: barber.workingHours,
      availableSlots: timeSlots
    });
  } catch (error) {
    console.error('Get availability error:', error);
    res.status(500).json({ error: 'Failed to fetch availability' });
  }
};

exports.createBarber = async (req, res) => {
  try {
    // Convert status string to isActive boolean if status is provided
    const createData = { ...req.body };
    if (createData.status) {
      createData.isActive = createData.status === 'active';
      delete createData.status; // Remove status from create data
    }
    
    const barber = await Barber.create(createData);
    res.status(201).json({
      message: 'Barber created successfully',
      barber
    });
  } catch (error) {
    console.error('Create barber error:', error);
    res.status(500).json({ error: 'Failed to create barber' });
  }
};

exports.updateBarber = async (req, res) => {
  try {
    const { id } = req.params;
    const barber = await Barber.findByPk(id);

    if (!barber) {
      return res.status(404).json({ error: 'Barber not found' });
    }

    // Convert status string to isActive boolean if status is provided
    const updateData = { ...req.body };
    if (updateData.status) {
      updateData.isActive = updateData.status === 'active';
      delete updateData.status; // Remove status from update data
    }

    await barber.update(updateData);

    res.json({
      message: 'Barber updated successfully',
      barber
    });
  } catch (error) {
    console.error('Update barber error:', error);
    res.status(500).json({ error: 'Failed to update barber' });
  }
};

exports.deleteBarber = async (req, res) => {
  try {
    const { id } = req.params;
    const barber = await Barber.findByPk(id);

    if (!barber) {
      return res.status(404).json({ error: 'Barber not found' });
    }

    await barber.destroy();

    res.json({ message: 'Barber deleted successfully' });
  } catch (error) {
    console.error('Delete barber error:', error);
    res.status(500).json({ error: 'Failed to delete barber' });
  }
};
