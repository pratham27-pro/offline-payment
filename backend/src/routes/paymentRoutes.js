const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { validatePayment } = require('../middleware/validation');

/**
 * @route   POST /api/payments/process
 * @desc    Process a payment
 * @access  Public
 */
router.post('/process', validatePayment, paymentController.processPayment);

/**
 * @route   GET /api/payments/history
 * @desc    Get payment history
 * @access  Public
 */
router.get('/history', paymentController.getPaymentHistory);

/**
 * @route   GET /api/payments/status/:id
 * @desc    Get payment status by ID
 * @access  Public
 */
router.get('/status/:id', paymentController.getPaymentStatus);

module.exports = router;
