const express = require('express');
const router = express.Router();
const { getAllEvents, getEventById, createEvent } = require('../controllers/eventcontroller');
const protect = require('../middleware/authMiddleware');

router.get('/', getAllEvents);           // public - browse & search
router.get('/:id', getEventById);       // public - single event
router.post('/', protect, createEvent); // auth required - create event

module.exports = router;