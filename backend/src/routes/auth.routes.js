const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { loginSchema, agentRegistrationSchema, hotelierRegistrationSchema, verifyOtpSchema } = require('../validators/auth.validator');

router.post('/login', validate(loginSchema), authController.login);
router.post('/register/agent', validate(agentRegistrationSchema), authController.registerAgent);
router.post('/register/hotelier', validate(hotelierRegistrationSchema), authController.registerHotelier);
router.post('/verify-otp', validate(verifyOtpSchema), authController.verifyOtp);
router.post('/verify-email', authController.verifyEmail);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);
router.post('/resend-otp', authController.resendOtp);
router.get('/profile', authenticate, authController.getProfile);
router.put('/profile', authenticate, authController.updateProfile);
module.exports = router;
