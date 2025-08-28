// controllers/ticketController.js

const { Ticket, Booking, User, Trip, Bus, Route, BookingSeat, Seat } = require('../models');

exports.getTicketDetails = async (req, res) => {
    try {
        const { bookingId } = req.params;

        const ticket = await Ticket.findOne({
            where: { booking_id: bookingId },
            include: [
                {
                    model: Booking,
                    // The 'include' for Booking is now an array of all its direct associations
                    include: [
                        { 
                            model: User, 
                            attributes: ['full_name', 'phone_number'] 
                        },
                        {
                            model: Trip,
                            include: [
                                { model: Bus, attributes: ['bus_number', 'bus_type'] },
                                { model: Route, attributes: ['origin', 'destination', 'duration'] }
                            ]
                        },
                        {
                            model: BookingSeat,
                            include: [
                                { model: Seat, attributes: ['seat_number'] }
                            ]
                        }
                    ]
                }
            ]
        });

        if (!ticket) {
            return res.status(404).json({ error: 'Ticket not found for this booking ID.' });
        }

        res.status(200).json({ ticket });

    } catch (error) {
        console.error('Error fetching ticket details:', error);
        res.status(500).json({ error: 'Failed to fetch ticket details.' });
    }
};