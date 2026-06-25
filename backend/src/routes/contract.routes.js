const express = require('express');
const router = express.Router();
const contractController = require('../controllers/contract.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

router.get('/', authenticate, contractController.getContracts);
router.get('/:id', authenticate, contractController.getContractById);
router.post('/', authenticate, authorize('admin', 'hotelier'), contractController.createContract);
router.put('/:id', authenticate, authorize('admin', 'hotelier'), contractController.updateContract);
router.delete('/:id', authenticate, authorize('admin', 'hotelier'), contractController.deleteContract);
router.post('/:id/blackout-dates', authenticate, authorize('admin', 'hotelier'), contractController.addBlackoutDate);
router.delete('/:id/blackout-dates/:dateId', authenticate, authorize('admin', 'hotelier'), contractController.removeBlackoutDate);
module.exports = router;
