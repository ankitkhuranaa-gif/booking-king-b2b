const jwt = require('jsonwebtoken');
const config = require('../config');
const db = require('../config/database');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ success: false, error: 'Access denied' });
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, config.jwt.secret);
    const user = await db('users').where({ id: decoded.userId }).first();
    if (!user) return res.status(401).json({ success: false, error: 'User not found' });
    if (user.status === 'suspended') return res.status(403).json({ success: false, error: 'Account suspended' });
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Invalid token' });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ success: false, error: 'Permission denied' });
  next();
};

const requireApproval = (req, res, next) => {
  if (req.user.status !== 'approved') return res.status(403).json({ success: false, error: 'Account not approved' });
  next();
};

module.exports = { authenticate, authorize, requireApproval };
