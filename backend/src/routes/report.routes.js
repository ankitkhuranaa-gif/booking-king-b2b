const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/bookings', reportController.getBookingReport);
router.get('/cancellations', reportController.getCancellationReport);
router.get('/wallet-ledger', reportController.getWalletLedger);
router.get('/gst', reportController.getGstReport);
router.get('/occupancy', reportController.getOccupancyReport);
router.get('/revenue', reportController.getRevenueReport);
module.exports = router;
