const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

router.use(authenticate);
router.use(authorize('admin'));
router.get('/dashboard', adminController.getDashboard);
router.get('/agents', adminController.getAgents);
router.post('/agents/:id/approve', adminController.approveAgent);
router.post('/agents/:id/reject', adminController.rejectAgent);
router.post('/agents/:id/suspend', adminController.suspendAgent);
router.get('/hoteliers', adminController.getHoteliers);
router.post('/hoteliers/:id/approve', adminController.approveHotelier);
router.post('/hoteliers/:id/reject', adminController.rejectHotelier);
router.get('/bookings', adminController.getAllBookings);
router.get('/reports/sales', adminController.getSalesReport);
router.get('/reports/commission', adminController.getCommissionReport);
module.exports = router;
