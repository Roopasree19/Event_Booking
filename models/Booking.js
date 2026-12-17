const mongoose = require('mongoose');


const bookingSchema = new mongoose.Schema(
    {
        event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    customerName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    ticketCount: {
        type: Number,
        required: true,
        min: 1
    },
    totalAmount: {
        type: Number,
        required: true
    },
    bookingReference: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['CONFIRMED', 'CANCELLED'],
        default: 'CONFIRMED'
    }
}, {
    timestamps: true
    }
);

module.exports = mongoose.model("Booking", bookingSchema);