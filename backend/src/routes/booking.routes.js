const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const { authenticate, authorize, requireApproval } = require('../middleware/auth.middleware');

router.use(authenticate);
router.post('/', authorize('agent'), requireApproval, bookingController.createBooking);
router.get('/', bookingController.getBookings);
router.get('/:id', bookingController.getBookingById);
router.post('/:id/cancel', authorize('agent', 'admin'), bookingController.cancelBooking);
router.post('/:id/confirm', authorize('hotelier', 'admin'), bookingController.confirmBooking);
router.get('/:id/voucher', bookingController.getVoucher);
router.get('/:id/voucher/download', bookingController.downloadVoucher);
module.exports = router;
