const express = require('express');
const router = express.Router();
const walletController = require('../controllers/wallet.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/balance', walletController.getBalance);
router.get('/transactions', walletController.getTransactions);
router.post('/recharge', authorize('agent'), walletController.initiateRecharge);
router.post('/:userId/adjust', authorize('admin'), walletController.adjustBalance);
router.post('/:userId/credit-limit', authorize('admin'), walletController.setCreditLimit);
module.exports = router;
