const nodemailer = require('nodemailer');
const config = require('../config');

async function sendEmail({ to, subject, html }) {
  if (config.nodeEnv === 'development') {
    console.log(`[DEV EMAIL] To: ${to} | Subject: ${subject}`);
    return { success: true };
  }
  const transporter = nodemailer.createTransport({ host: config.email.host, port: config.email.port, auth: { user: config.email.user, pass: config.email.pass } });
  await transporter.sendMail({ from: `"${config.email.fromName}" <${config.email.fromEmail}>`, to, subject, html });
  return { success: true };
}
async function sendBookingConfirmation(bookingId) { console.log(`[DEV] Booking confirmation email for ${bookingId}`); }
module.exports = { sendEmail, sendBookingConfirmation };
