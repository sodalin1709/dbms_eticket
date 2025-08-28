const { Trip, Bus, Route, Seat, BookingSeat,Booking, sequelize } = require('../models');

exports.getAllTrips = async (req, res) => {
    try {
        const trips = await Trip.findAll({
            include: [{ model: Bus }, { model: Route }],
        });
        res.status(200).json({ trips });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTripDetails = async (req, res) => {
    try {
        const { tripId } = req.params;
        const trip = await Trip.findByPk(tripId, {
            include: [{ model: Bus }, { model: Route }],
        });
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found.' });
        }
        res.status(200).json({ trip });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAvailableSeats = async (req, res) => {
    try {
        const { tripId } = req.params;
        const trip = await Trip.findByPk(tripId);

        if (!trip) {
            return res.status(404).json({ message: 'Trip not found.' });
        }

        // --- This is the corrected logic ---
        // 1. Find all bookings for the given tripId and include their associated seats.
        const bookingsForTrip = await Booking.findAll({
            where: { trip_id: tripId },
            include: [{
                model: BookingSeat,
                attributes: ['seat_id'], // We only need the seat_id from the booking_seat table
            }]
        });

        // 2. Extract just the seat_id numbers from the nested response.
        const bookedSeatIds = bookingsForTrip.flatMap(booking =>
            booking.BookingSeats.map(bookedSeat => bookedSeat.seat_id)
        );
        // --- End of corrected logic ---

        // Find all seats that belong to the bus for this trip
        const allBusSeats = await Seat.findAll({
            where: { bus_id: trip.bus_id },
        });

        // Filter out the booked seats to find the available ones
        const availableSeats = allBusSeats.filter(seat => !bookedSeatIds.includes(seat.seat_id));

        res.status(200).json({
            total_seats: allBusSeats.length,
            booked_seats: bookedSeatIds.length,
            available_seats: availableSeats,
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// exports.bookTrip = async (req, res) => {
//     const t = await sequelize.transaction();
//     try {
//         const { user_id, trip_id, seat_ids } = req.body;

//         // Check for seat availability in a transaction
//         const bookedSeats = await BookingSeat.findAll({
//             where: { trip_id: trip_id, seat_id: seat_ids },
//             transaction: t,
//         });

//         if (bookedSeats.length > 0) {
//             await t.rollback();
//             return res.status(409).json({ message: 'One or more seats are already booked.' });
//         }

//         // Create a new booking
//         const newBooking = await Booking.create({ user_id, trip_id, status: true }, { transaction: t });

//         // Create a booking_seat entry for each selected seat
//         const bookingSeats = seat_ids.map(seat_id => ({
//             booking_id: newBooking.booking_id,
//             seat_id,
//             trip_id,
//             final_price: 15.00, // Example price, you would fetch this dynamically
//         }));

//         await BookingSeat.bulkCreate(bookingSeats, { transaction: t });

//         // For simplicity, we are not creating payment or ticket entries here
//         // A real system would continue with payment and ticket generation logic

//         await t.commit();
//         res.status(201).json({ message: 'Trip booked successfully', booking: newBooking });
//     } catch (error) {
//         await t.rollback();
//         res.status(500).json({ error: error.message });
//     }
// };