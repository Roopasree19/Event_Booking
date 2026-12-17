
const Event = require('../models/Event');

// Add new event
const addEvent = async (req, res) => {
    try {
        const {
            name, description, date, time,
            location, ticketPrice,
            totalSeats,availableSeats
        } = req.body;

        if (!name || !ticketPrice || !location || !date || !time || !totalSeats) {
            return res.status(400).json({
                success: false,
                message: "Provide required fields."
            });
        }

        if (ticketPrice <= 0 || totalSeats <= 0) {
            return res.status(400).json({
                success: false,
                message: "Price and total seats must be greater than 0."
            });
        }

        const event = await Event.create({
            name,
            description,
            date,
            time,
            location,
            ticketPrice,
            totalSeats,
            availableSeats: totalSeats
        });

        res.status(201).json({
            success: true,
            message: "Event added successfully.",
            data: event
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

// Get all events
const getEvents = async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json({
            success: true,
            data: events
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get event by ID
const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found."
            });
        }
        res.status(200).json({
            success: true,
            data: event
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid event ID."
        });
    }
};

//get event by name
const getEventsByName = async (req,res) =>{
    try {
        const name = req.params.name;
        const events = await Event.find({
            name: name
        });
        res.status(200).json({
            success:true,
           data: events
        });
    } catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

//get upcoming events
const getupcomingEvents = async (req,res)=>{
    try{
        const events = await Event.find();
        const upcomingEvents = events.filter(event =>{
            return new Date(event.date) > new Date();
        });
     res.status(200).json({
        success:true,
        data: upcomingEvents
     }) ;
    } catch(error){
        res.status(500).json({
        success:false,
        message: error.message});
    }
};

//get events by location
const getEventsByLocation = async (req, res) => {
    try {
        const location = req.params.location;

        const events = await Event.find({
            location: location
        });

        res.status(200).json({
            success: true,
            data: events
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update event
const updateEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Event updated successfully.",
            data: event
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete event
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Event deleted successfully."
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};




// Export functions
module.exports = {
    addEvent,
    getEvents,
    getupcomingEvents,
    getEventsByName,
    getEventsByLocation,
    getEventById,
    updateEvent,
    deleteEvent
    
};
