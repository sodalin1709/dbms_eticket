const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');

// Route for getting ticket details by booking ID
router.get('/:bookingId', ticketController.getTicketDetails);

module.exports = router;