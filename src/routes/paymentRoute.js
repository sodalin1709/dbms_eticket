const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// Route for simulating a payment
router.post('/', paymentController.createPayment);

module.exports = router;