const express = require('express');
const router = express.Router();
const voucherController = require('../controllers/voucher.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);
router.get('/:id', voucherController.getVoucher);
router.get('/:id/download', voucherController.downloadVoucher);
router.post('/:id/resend', voucherController.resendVoucher);
module.exports = router;
