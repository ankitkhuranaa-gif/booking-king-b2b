const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const config = require('../config');
const { sendOtp } = require('../services/otp.service');
const { sendEmail } = require('../services/email.service');

function generateToken(user) {
  return jwt.sign({ id: user.id, role: user.role, email: user.email }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await db('users').where({ email }).first();
    if (!user) return res.status(401).json({ success: false, error: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ success: false, error: 'Invalid credentials' });
    if (!user.is_verified) return res.status(403).json({ success: false, error: 'Account not verified' });
    if (user.status !== 'active') return res.status(403).json({ success: false, error: 'Account is not active' });
    const token = generateToken(user);
    res.json({ success: true, data: { token, user: { id: user.id, email: user.email, role: user.role, name: user.name } } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function registerAgent(req, res) {
  try {
    const { name, email, password, mobile, company_name, gst_number, pan_number } = req.body;
    const existing = await db('users').where({ email }).first();
    if (existing) return res.status(409).json({ success: false, error: 'Email already registered' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const [user] = await db('users').insert({ name, email, password: hashedPassword, mobile, role: 'agent', status: 'pending', is_verified: false }).returning('*');
    await db('agents').insert({ user_id: user.id, company_name, gst_number, pan_number });
    await sendOtp(mobile, 'registration');
    res.status(201).json({ success: true, data: { userId: user.id, message: 'Registration successful. Please verify OTP.' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function registerHotelier(req, res) {
  try {
    const { name, email, password, mobile, company_name, gst_number } = req.body;
    const existing = await db('users').where({ email }).first();
    if (existing) return res.status(409).json({ success: false, error: 'Email already registered' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const [user] = await db('users').insert({ name, email, password: hashedPassword, mobile, role: 'hotelier', status: 'pending', is_verified: false }).returning('*');
    await db('hoteliers').insert({ user_id: user.id, company_name, gst_number });
    await sendOtp(mobile, 'registration');
    res.status(201).json({ success: true, data: { userId: user.id, message: 'Registration successful. Please verify OTP.' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function verifyOtp(req, res) {
  try {
    const { mobile, otp } = req.body;
    const record = await db('otps').where({ mobile, otp }).where('expires_at', '>', new Date()).orderBy('created_at', 'desc').first();
    if (!record) return res.status(400).json({ success: false, error: 'Invalid or expired OTP' });
    await db('users').where({ mobile }).update({ is_verified: true });
    await db('otps').where({ id: record.id }).delete();
    res.json({ success: true, data: { message: 'OTP verified successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function verifyEmail(req, res) {
  try {
    const { token } = req.query;
    const decoded = jwt.verify(token, config.jwt.secret);
    await db('users').where({ id: decoded.id }).update({ email_verified: true });
    res.json({ success: true, data: { message: 'Email verified successfully' } });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Invalid or expired token' });
  }
}

async function forgotPassword(req, res) {
  try {
    const { email } = req.body;
    const user = await db('users').where({ email }).first();
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    const resetToken = jwt.sign({ id: user.id }, config.jwt.secret, { expiresIn: '1h' });
    await sendEmail({ to: email, subject: 'Password Reset', html: `<p>Reset link: ${config.frontendUrl}/reset-password?token=${resetToken}</p>` });
    res.json({ success: true, data: { message: 'Password reset email sent' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function resetPassword(req, res) {
  try {
    const { token, password } = req.body;
    const decoded = jwt.verify(token, config.jwt.secret);
    const hashedPassword = await bcrypt.hash(password, 10);
    await db('users').where({ id: decoded.id }).update({ password: hashedPassword });
    res.json({ success: true, data: { message: 'Password reset successful' } });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Invalid or expired token' });
  }
}

async function resendOtp(req, res) {
  try {
    const { mobile } = req.body;
    await sendOtp(mobile, 'registration');
    res.json({ success: true, data: { message: 'OTP resent successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getProfile(req, res) {
  try {
    const user = await db('users').where({ id: req.user.id }).select('id', 'name', 'email', 'mobile', 'role', 'status').first();
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    let profile = {};
    if (user.role === 'agent') profile = await db('agents').where({ user_id: user.id }).first();
    if (user.role === 'hotelier') profile = await db('hoteliers').where({ user_id: user.id }).first();
    res.json({ success: true, data: { ...user, profile } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function updateProfile(req, res) {
  try {
    const { name, mobile, company_name } = req.body;
    await db('users').where({ id: req.user.id }).update({ name, mobile, updated_at: new Date() });
    if (req.user.role === 'agent' && company_name) {
      await db('agents').where({ user_id: req.user.id }).update({ company_name });
    }
    if (req.user.role === 'hotelier' && company_name) {
      await db('hoteliers').where({ user_id: req.user.id }).update({ company_name });
    }
    res.json({ success: true, data: { message: 'Profile updated successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { login, registerAgent, registerHotelier, verifyOtp, verifyEmail, forgotPassword, resetPassword, resendOtp, getProfile, updateProfile };
