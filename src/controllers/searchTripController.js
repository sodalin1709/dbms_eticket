// controllers/tripController.js

// Import your Sequelize models and the Op operator
const { Trip, Route, Bus } = require('../models');
const { Op } = require('sequelize');

/**
 * Handles the GET request to retrieve a list of available trips.
 */
exports.getAvailableTrips = async (req, res) => {
    const { origin, destination } = req.query;

    if (!origin || !destination) {
        return res.status(400).json({
            error: 'Both origin and destination query parameters are required.'
        });
    }

    try {
        const trips = await Trip.findAll({
            include: [{
                model: Route,
                where: {
                    // *** CHANGE Op.iLike to Op.like here ***
                    origin: {
                        [Op.like]: origin // This will generate 'LIKE' which MySQL supports
                    },
                    destination: {
                        [Op.like]: destination // This will also generate 'LIKE'
                    }
                },
                attributes: ['origin', 'destination']
            }, {
                model: Bus,
                attributes: ['bus_type', 'bus_number']
            }],
            attributes: ['trip_id', 'arrival_time', 'departure_time', 'price']
        });

        if (trips.length === 0) {
            return res.status(404).json({
                message: 'No trips found for the specified route.'
            });
        }

        res.status(200).json({
            message: 'Trips retrieved successfully.',
            data: trips
        });

    } catch (error) {
        console.error('Error fetching trips:', error);
        res.status(500).json({
            error: 'Internal server error.'
        });
    }
};