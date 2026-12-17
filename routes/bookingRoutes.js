const express = require('express');
const router = express.Router();

const {
    createBooking,
    getBookings,
    getBookingById,
    getBookingByReference,
    cancelBooking
} = require('../controllers/bookingController');

// Booking routes
router.post('/', createBooking);
router.get('/', getBookings);
router.get('/reference/:reference', getBookingByReference);
router.get('/:id', getBookingById);
router.put('/:id/cancel', cancelBooking);

module.exports = router;