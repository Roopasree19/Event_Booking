const { number } = require('framer-motion');
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
   
    name: {
        type: String,
        required: [true, "Event name is required."],
        trim: true
    },
    description: {
        type: String
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    ticketPrice: {
        type: Number,
        required: true,
        min: 0
    },
    totalSeats: {
        type: Number,
        required: true,
        min: 1
    },
    availableSeats: {
        type: Number,
        required: true,
        min: 0
    }
}, {
    timestamps: true
}
);

module.exports = mongoose.model('Event', eventSchema);