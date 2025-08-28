// controllers/bookingController.js

const { sequelize } = require('../models');
const { Booking, BookingSeat, Seat, Trip } = require('../models');

exports.createBooking = async (req, res) => {
    // This now expects snake_case and an array of seat_ids
    const { user_id, trip_id, seat_ids } = req.body;

    // --- 1. Basic Validation ---
    if (!user_id || !trip_id || !seat_ids || !Array.isArray(seat_ids) || seat_ids.length === 0) {
        return res.status(400).json({ error: 'User ID, Trip ID, and an array of Seat IDs are required.' });
    }

    const t = await sequelize.transaction();

    try {
        // --- 2. Fetch Trip Info (like price) ---
        const trip = await Trip.findByPk(trip_id, { transaction: t });
        if (!trip) {
            await t.rollback();
            return res.status(404).json({ error: 'Trip not found.' });
        }
        const finalPricePerSeat = trip.price;

        // --- 3. Create a single booking record ---
        const newBooking = await Booking.create({
            user_id: user_id,
            trip_id: trip_id,
            status: true
        }, { transaction: t });

        // --- 4. Process each seat within the transaction ---
        for (const seatId of seat_ids) {
            // Check if the seat is available
            const seat = await Seat.findOne({
                where: { seat_id: seatId, is_booked: false },
                transaction: t
            });

            if (!seat) {
                await t.rollback();
                return res.status(409).json({ error: `Seat ${seatId} is already booked or does not exist.` });
            }

            // Create a record in the booking_seat junction table
            await BookingSeat.create({
                booking_id: newBooking.booking_id,
                seat_id: seatId,
                trip_id: trip_id, // <-- This line is kept for the old DB structure
                final_price: finalPricePerSeat
            }, { transaction: t });

            // Update the seat to mark it as booked
            await seat.update({ is_booked: true }, { transaction: t });
        }

        // --- 5. Commit the transaction ---
        await t.commit();

        res.status(201).json({
            message: 'Booking created successfully!',
            booking: newBooking
        });

    } catch (error) {
        await t.rollback();
        console.error('Booking failed:', error);
        res.status(500).json({ error: 'Booking failed due to a server error.' });
    }
};