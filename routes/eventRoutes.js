const express = require('express');
const router = express.Router();



const {
    addEvent,
    getEvents,
    getupcomingEvents,
    
    getEventsByLocation,
    getEventsByName,
    getEventById,
    updateEvent,
    deleteEvent
} = require('../controllers/eventController');

// Event routes
router.post('/', addEvent);
router.get('/', getEvents);
router.get('/upcomingEvents', getupcomingEvents);
router.get('/location/:location', getEventsByLocation);
router.get('/name/:name',getEventsByName);
router.get('/:id', getEventById);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);
module.exports = router;