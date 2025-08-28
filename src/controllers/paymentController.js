const { Payment, Booking, Ticket } = require('../models');

exports.createPayment = async (req, res) => {
    const { bookingId, totalAmount, paymentMethod } = req.body;

    if (!bookingId || !totalAmount || !paymentMethod) {
        return res.status(400).json({ error: 'All payment details are required.' });
    }

    try {
        const booking = await Booking.findByPk(bookingId);
        if (!booking) {
            return res.status(404).json({ error: 'Booking not found.' });
        }
        
        // Create the payment record
        const newPayment = await Payment.create({
            booking_id: bookingId,
            payment_method: paymentMethod,
            total_amount: totalAmount,
            payment_date: new Date(),
            payment_status: 'paid'
        });

        // ⭐ NEW LOGIC: Create the ticket record after a successful payment
        await Ticket.create({
            booking_id: bookingId,
            ticket_number: `TICKET-${Math.floor(Math.random() * 100000)}`, // Generate a simple unique number
            issue_date: new Date()
        });

        res.status(201).json({
            message: 'Payment processed and ticket generated successfully.',
            paymentId: newPayment.payment_id
        });

    } catch (error) {
        console.error('Payment processing failed:', error);
        res.status(500).json({ error: 'Payment processing failed due to server error.' });
    }
};