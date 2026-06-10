const express = require('express');
const router = express.Router();
const barberController = require('../controllers/barber.controller');
const { authenticate } = require('../middleware/auth');

router.get('/', barberController.getAllBarbers);
router.get('/:id', barberController.getBarberById);
router.get('/:id/services', barberController.getBarberServices);
router.get('/:id/availability', barberController.getBarberAvailability);

// Admin only routes
router.post('/', authenticate, barberController.createBarber);
router.put('/:id', authenticate, barberController.updateBarber);
router.delete('/:id', authenticate, barberController.deleteBarber);

module.exports = router;
