const mongoose = require('mongoose');
const Event = require('../models/Event');
const Booking = require('../models/Booking');

// Create booking
const createBooking = async (req, res) => {
    try {
        const {
            eventId,
            customerName,
            email,
            ticketCount,
           
        } = req.body;

        if (!eventId || !customerName || !email || ticketCount === undefined) {
            return res.status(400).json({
                message: 'Please enter all required fields'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).json({
                message: 'Invalid event ID'
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: 'Please enter a valid email'
            });
        }

        if (!Number.isInteger(ticketCount) || ticketCount <= 0) {
            return res.status(400).json({
                message: 'Ticket count must be a positive whole number'
            });
        }

        // Check event and reduce available seats atomically
        const event = await Event.findOneAndUpdate(
            {
                _id: eventId,
                date: { $gt: new Date() },
                availableSeats: { $gte: ticketCount }
            },
            {
                $inc: { availableSeats: -ticketCount }
            },
            {
               returnDocument: 'after'
            }
        );

        if (!event) {
            return res.status(400).json({
                message: 'Event not found, already started, or not enough seats'
            });
        }

        const bookingReference ='EvRef' + Date.now() + '-' +
            Math.random().toString(36).substring(2, 8).toUpperCase();

        try {
            const booking = await Booking.create({
                event: eventId,
                customerName,
                email,
                ticketCount,
                totalAmount: event.ticketPrice * ticketCount,
                bookingReference
            });

            res.status(201).json({
                message: 'Booking successful',
                data:booking
            });
        } catch (error) {
            // Restore seats if booking creation fails
            await Event.findByIdAndUpdate(eventId, {
                $inc: { availableSeats: ticketCount }
            });

            throw error;
        }
    } catch (error) {
        res.status(500).json({ 
            message: error.message 
        });
    }
};

// Get all bookings
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('event', 'name date location');
          
        const bookingDetails = bookings.map(booking => ({
            customerName: booking.customerName,
            email: booking.email,
            ticketCount: booking.ticketCount,
            totalAmount: booking.totalAmount,
            status: booking.status,
            event: booking.event
        }));

        const confirmedBookings = bookingDetails.filter(
            booking => booking.status === 'CONFIRMED'
        );

        const totalTickets = confirmedBookings.reduce(
            (total, booking) => total + booking.ticketCount,
            0
        );

        const totalAmount = confirmedBookings.reduce(
            (total, booking) => total + booking.totalAmount,
            0
        );

         const response = {
            ...{
                totalBookings: confirmedBookings.length,
                totalTickets,
                totalAmount
            },
            data: confirmedBookings
        };

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({
             message: error.message
             });
    }
};

// Get booking by ID
const getBookingById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid booking ID'
            });
        }

        const booking = await Booking.findById(req.params.id)
            .populate('event');

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get booking by reference
const getBookingByReference = async (req, res) => {
    try {
        const booking = await Booking.findOne({
            bookingReference: req.params.reference
        }).populate('event');

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Cancel booking
const cancelBooking = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid booking ID'
            });
        }

        const booking = await Booking.findOneAndUpdate(
            {
                _id: req.params.id,
                status: 'CONFIRMED'
            },
            {
                $set: { status: 'CANCELLED' }
            },
            {
                returnDocument: 'after'
            }
        );

        if (!booking) {
            return res.status(400).json({
                message: 'Booking not found or already cancelled'
            });
        }

        await Event.findByIdAndUpdate(booking.event, {
            $inc: { availableSeats: booking.ticketCount }
        });

        res.status(200).json({
            message: 'Booking cancelled successfully',
            booking
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getBookings,
    getBookingById,
    getBookingByReference,
    cancelBooking
};