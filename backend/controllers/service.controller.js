const { Service } = require('../models');

exports.getAllServices = async (req, res) => {
  try {
    const { category, includeInactive } = req.query;
    
    console.log('🔧 Fetching all services for admin...');
    
    const where = {};
    
    // For admin panel, include inactive services by default
    // For customer API, filter by isActive (backward compatibility)
    if (includeInactive === undefined || includeInactive === 'true') {
      // Admin view - show all services
      console.log('   Including inactive services');
    } else {
      // Customer view - only active services
      where.isActive = true;
      console.log('   Filtering active services only');
    }
    
    if (category) {
      where.category = category;
    }

    const services = await Service.findAll({
      where,
      order: [['name', 'ASC']],
      raw: true
    });

    console.log(`✅ Found ${services.length} services`);

    // Transform to match admin panel format
    const transformedServices = services.map(service => ({
      id: service.id,
      name: service.name,
      description: service.description || '',
      category: service.category || 'General',
      price: parseFloat(service.price) || 0,
      duration: service.durationMinutes || 30,
      duration_minutes: service.durationMinutes || 30,
      is_active: service.isActive,
      status: service.isActive ? 'active' : 'inactive',
      created_at: service.created_at,
      updated_at: service.updated_at
    }));

    res.json({ 
      success: true,
      services: transformedServices,
      total: transformedServices.length
    });
  } catch (error) {
    console.error('❌ Get services error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch services',
      message: error.message
    });
  }
};

exports.getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    res.json({ service });
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ error: 'Failed to fetch service' });
  }
};

exports.createService = async (req, res) => {
  try {
    const { name, description, category, price, duration, duration_minutes } = req.body;
    
    console.log('➕ Creating new service:', { name, category, price });

    // Validation
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        error: 'Name and price are required'
      });
    }

    const service = await Service.create({
      name,
      description: description || '',
      category: category || 'General',
      price: parseFloat(price),
      durationMinutes: duration_minutes || duration || 30,
      isActive: true
    });

    console.log(`✅ Service created with ID: ${service.id}`);

    // Transform response
    const transformedService = {
      id: service.id,
      name: service.name,
      description: service.description,
      category: service.category,
      price: service.price,
      duration_minutes: service.durationMinutes,
      is_active: service.isActive,
      created_at: service.createdAt
    };
    
    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      service: transformedService
    });
  } catch (error) {
    console.error('❌ Create service error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to create service',
      message: error.message
    });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category, price, duration, duration_minutes, is_active } = req.body;
    
    console.log(`📝 Updating service ID: ${id}`);

    const service = await Service.findByPk(id);

    if (!service) {
      return res.status(404).json({ 
        success: false,
        error: 'Service not found' 
      });
    }

    // Update fields
    if (name) service.name = name;
    if (description !== undefined) service.description = description;
    if (category) service.category = category;
    if (price !== undefined) service.price = parseFloat(price);
    if (duration_minutes !== undefined) service.durationMinutes = duration_minutes;
    else if (duration !== undefined) service.durationMinutes = duration;
    if (is_active !== undefined) service.isActive = is_active;

    await service.save();

    console.log(`✅ Service updated: ${service.name}`);

    // Transform response
    const transformedService = {
      id: service.id,
      name: service.name,
      description: service.description,
      category: service.category,
      price: service.price,
      duration_minutes: service.durationMinutes,
      is_active: service.isActive,
      updated_at: service.updatedAt
    };

    res.json({
      success: true,
      message: 'Service updated successfully',
      service: transformedService
    });
  } catch (error) {
    console.error('❌ Update service error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to update service',
      message: error.message
    });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log(`🗑️ Deleting service ID: ${id}`);
    
    const service = await Service.findByPk(id);

    if (!service) {
      return res.status(404).json({ 
        success: false,
        error: 'Service not found' 
      });
    }

    // Soft delete by setting isActive to false
    await service.update({ isActive: false });

    console.log(`✅ Service deleted (soft): ${service.name}`);

    res.json({ 
      success: true,
      message: 'Service deleted successfully' 
    });
  } catch (error) {
    console.error('❌ Delete service error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete service',
      message: error.message
    });
  }
};
