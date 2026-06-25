const db = require('../config/database');
const { generateVoucherPdf } = require('../services/voucher.service');
const { sendEmail } = require('../services/email.service');

async function getVoucher(req, res) {
  try {
    const voucher = await db('vouchers').where({ booking_id: req.params.bookingId }).first();
    if (!voucher) return res.status(404).json({ success: false, error: 'Voucher not found' });
    res.json({ success: true, data: voucher });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function downloadVoucher(req, res) {
  try {
    const voucher = await db('vouchers').where({ booking_id: req.params.bookingId }).first();
    if (!voucher) return res.status(404).json({ success: false, error: 'Voucher not found' });
    const pdfPath = await generateVoucherPdf(voucher);
    res.json({ success: true, data: { downloadUrl: pdfPath } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function resendVoucher(req, res) {
  try {
    const voucher = await db('vouchers').where({ booking_id: req.params.bookingId }).first();
    if (!voucher) return res.status(404).json({ success: false, error: 'Voucher not found' });
    const booking = await db('bookings').where({ id: req.params.bookingId }).first();
    const user = await db('users').where({ id: booking.agent_id }).first();
    await sendEmail({
      to: user.email,
      subject: `Voucher - ${voucher.voucher_number}`,
      html: `<p>Your booking voucher ${voucher.voucher_number} is attached.</p>`
    });
    res.json({ success: true, data: { message: 'Voucher resent successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getVoucher, downloadVoucher, resendVoucher };
