const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');

// Define trip routes
router.get('/', tripController.getAllTrips);
router.get('/:tripId', tripController.getTripDetails);
router.get('/:tripId/available-seats', tripController.getAvailableSeats);
//router.post('/book', tripController.bookTrip);

module.exports = router;
