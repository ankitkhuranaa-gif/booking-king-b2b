const db = require('../config/database');
function generateOtp() { return Math.floor(100000 + Math.random() * 900000).toString(); }
async function sendOtp(mobile, purpose = 'registration', type = 'sms') {
  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await db('otps').insert({ mobile, otp, type, purpose, expires_at: expiresAt });
  console.log(`[DEV] OTP for ${mobile}: ${otp}`);
  return { success: true, otp };
}
async function sendWhatsAppOtp(mobile, purpose = 'registration') { return sendOtp(mobile, purpose, 'whatsapp'); }
module.exports = { sendOtp, sendWhatsAppOtp };
