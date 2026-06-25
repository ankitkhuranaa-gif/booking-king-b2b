const Joi = require('joi');

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const agentRegistrationSchema = Joi.object({
  companyName: Joi.string().min(2).max(200).required(),
  contactPerson: Joi.string().min(2).max(100).required(),
  mobile: Joi.string().pattern(/^[6-9]\d{9}$/).required(),
  email: Joi.string().email().required(),
  panNumber: Joi.string().pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/).required(),
  gstNumber: Joi.string().optional().allow(''),
  address: Joi.string().min(5).required(),
  city: Joi.string().min(2).required(),
  state: Joi.string().min(2).required(),
  password: Joi.string().min(8).required(),
});

const hotelierRegistrationSchema = Joi.object({
  hotelName: Joi.string().min(2).max(200).required(),
  contactPerson: Joi.string().min(2).max(100).required(),
  mobile: Joi.string().pattern(/^[6-9]\d{9}$/).required(),
  email: Joi.string().email().required(),
  hotelAddress: Joi.string().min(5).required(),
  city: Joi.string().min(2).required(),
  state: Joi.string().min(2).required(),
  gstNumber: Joi.string().required(),
  password: Joi.string().min(8).required(),
});

const verifyOtpSchema = Joi.object({
  mobile: Joi.string().pattern(/^[6-9]\d{9}$/).required(),
  otp: Joi.string().length(6).required(),
});

module.exports = { loginSchema, agentRegistrationSchema, hotelierRegistrationSchema, verifyOtpSchema };
