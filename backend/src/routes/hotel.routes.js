const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotel.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

router.get('/search', hotelController.searchHotels);
router.get('/:id', hotelController.getHotelById);
router.get('/:id/rooms', hotelController.getHotelRooms);
router.get('/:id/availability', hotelController.checkAvailability);
router.post('/', authenticate, authorize('admin', 'hotelier'), hotelController.createHotel);
router.put('/:id', authenticate, authorize('admin', 'hotelier'), hotelController.updateHotel);
router.delete('/:id', authenticate, authorize('admin'), hotelController.deleteHotel);
router.post('/:hotelId/rooms', authenticate, authorize('admin', 'hotelier'), hotelController.addRoom);
router.put('/:hotelId/rooms/:roomId', authenticate, authorize('admin', 'hotelier'), hotelController.updateRoom);
router.delete('/:hotelId/rooms/:roomId', authenticate, authorize('admin', 'hotelier'), hotelController.deleteRoom);
module.exports = router;
