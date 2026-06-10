const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const { authenticate } = require('../middleware/auth');

// All booking routes require authentication
router.use(authenticate);

router.post('/', bookingController.createBooking);
router.get('/', bookingController.getUserBookings);
router.get('/:id', bookingController.getBookingById);
router.put('/:id/cancel', bookingController.cancelBooking);
router.put('/:id/complete', bookingController.completeBooking);
router.put('/:id/rate', bookingController.rateBooking);

module.exports = router;
