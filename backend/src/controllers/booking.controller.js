const db = require('../config/database');
const { generateVoucher, generateVoucherPdf } = require('../services/voucher.service');

async function createBooking(req, res) {
  try {
    const { hotel_id, room_id, check_in_date, check_out_date, number_of_rooms, guests, meal_plan, special_requests } = req.body;
    const room = await db('rooms').where({ id: room_id, hotel_id }).first();
    if (!room) return res.status(404).json({ success: false, error: 'Room not found' });
    const nights = Math.ceil((new Date(check_out_date) - new Date(check_in_date)) / (1000 * 60 * 60 * 24));
    const totalAmount = room.base_price * number_of_rooms * nights;
    const wallet = await db('wallets').where({ user_id: req.user.id }).first();
    if (!wallet || wallet.balance < totalAmount) {
      return res.status(400).json({ success: false, error: 'Insufficient wallet balance' });
    }
    const bookingId = `BK-${Date.now()}`;
    const [booking] = await db('bookings').insert({
      booking_id: bookingId, agent_id: req.user.id, hotel_id, room_id, check_in_date, check_out_date,
      number_of_rooms, number_of_nights: nights, guests: JSON.stringify(guests || []),
      meal_plan, special_requests, total_amount: totalAmount, status: 'confirmed'
    }).returning('*');
    await db('wallets').where({ user_id: req.user.id }).decrement('balance', totalAmount);
    await db('wallet_transactions').insert({
      wallet_id: wallet.id, type: 'debit', amount: totalAmount,
      description: `Booking ${bookingId}`, reference_id: booking.id
    });
    await generateVoucher(booking.id);
    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getBookings(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = db('bookings').where({ agent_id: req.user.id });
    if (status) query = query.where({ status });
    const bookings = await query.orderBy('created_at', 'desc').limit(limit).offset((page - 1) * limit);
    const [{ count }] = await db('bookings').where({ agent_id: req.user.id }).count();
    res.json({ success: true, data: { bookings, total: parseInt(count), page: parseInt(page), limit: parseInt(limit) } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getBookingById(req, res) {
  try {
    const booking = await db('bookings').where({ id: req.params.id }).first();
    if (!booking) return res.status(404).json({ success: false, error: 'Booking not found' });
    const hotel = await db('hotels').where({ id: booking.hotel_id }).first();
    const room = await db('rooms').where({ id: booking.room_id }).first();
    res.json({ success: true, data: { ...booking, hotel, room } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function cancelBooking(req, res) {
  try {
    const booking = await db('bookings').where({ id: req.params.id, agent_id: req.user.id }).first();
    if (!booking) return res.status(404).json({ success: false, error: 'Booking not found' });
    if (booking.status === 'cancelled') return res.status(400).json({ success: false, error: 'Booking already cancelled' });
    await db('bookings').where({ id: booking.id }).update({ status: 'cancelled', cancelled_at: new Date() });
    const refundAmount = booking.total_amount;
    await db('wallets').where({ user_id: req.user.id }).increment('balance', refundAmount);
    const wallet = await db('wallets').where({ user_id: req.user.id }).first();
    await db('wallet_transactions').insert({
      wallet_id: wallet.id, type: 'credit', amount: refundAmount,
      description: `Refund for ${booking.booking_id}`, reference_id: booking.id
    });
    res.json({ success: true, data: { message: 'Booking cancelled and refund processed' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function confirmBooking(req, res) {
  try {
    const [booking] = await db('bookings').where({ id: req.params.id }).update({ status: 'confirmed', confirmed_at: new Date() }).returning('*');
    if (!booking) return res.status(404).json({ success: false, error: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getVoucher(req, res) {
  try {
    const voucher = await db('vouchers').where({ booking_id: req.params.id }).first();
    if (!voucher) return res.status(404).json({ success: false, error: 'Voucher not found' });
    res.json({ success: true, data: voucher });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function downloadVoucher(req, res) {
  try {
    const voucher = await db('vouchers').where({ booking_id: req.params.id }).first();
    if (!voucher) return res.status(404).json({ success: false, error: 'Voucher not found' });
    const pdfPath = await generateVoucherPdf(voucher);
    res.json({ success: true, data: { downloadUrl: pdfPath } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { createBooking, getBookings, getBookingById, cancelBooking, confirmBooking, getVoucher, downloadVoucher };
