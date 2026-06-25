require('dotenv').config();
module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  db: { host: process.env.DB_HOST || 'localhost', port: process.env.DB_PORT || 5432, name: process.env.DB_NAME || 'booking_king', user: process.env.DB_USER || 'postgres', password: process.env.DB_PASSWORD || 'password' },
  jwt: { secret: process.env.JWT_SECRET || 'super-secret-jwt-key', expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
  email: { host: process.env.SMTP_HOST || 'smtp.gmail.com', port: process.env.SMTP_PORT || 587, user: process.env.SMTP_USER, pass: process.env.SMTP_PASS, fromEmail: process.env.FROM_EMAIL || 'noreply@bookingking.com', fromName: 'Booking King' },
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
};
