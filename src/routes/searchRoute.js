const express = require('express');
const router = express.Router();
const tripController = require('../controllers/searchTripController');

// Define the route for fetching trips with query parameters
// The controller function getAvailableTrips will handle the request
router.get('/', tripController.getAvailableTrips);

module.exports = router;