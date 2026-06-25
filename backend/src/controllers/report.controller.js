const db = require('../config/database');

async function getBookingReport(req, res) {
  try {
    const { from, to, agent_id, hotel_id } = req.query;
    let query = db('bookings')
      .leftJoin('hotels', 'bookings.hotel_id', 'hotels.id')
      .leftJoin('users', 'bookings.agent_id', 'users.id');
    if (from) query = query.where('bookings.created_at', '>=', from);
    if (to) query = query.where('bookings.created_at', '<=', to);
    if (agent_id) query = query.where('bookings.agent_id', agent_id);
    if (hotel_id) query = query.where('bookings.hotel_id', hotel_id);
    const bookings = await query.select(
      'bookings.*', 'hotels.name as hotel_name', 'users.name as agent_name'
    ).orderBy('bookings.created_at', 'desc');
    const [summary] = await db('bookings')
      .count('* as total').sum('total_amount as revenue');
    res.json({ success: true, data: { bookings, summary } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}


async function getCancellationReport(req, res) {
  try {
    const { from, to } = req.query;
    let query = db('bookings').where({ status: 'cancelled' })
      .leftJoin('hotels', 'bookings.hotel_id', 'hotels.id');
    if (from) query = query.where('bookings.cancelled_at', '>=', from);
    if (to) query = query.where('bookings.cancelled_at', '<=', to);
    const cancellations = await query.select(
      'bookings.*', 'hotels.name as hotel_name'
    ).orderBy('bookings.cancelled_at', 'desc');
    res.json({ success: true, data: cancellations });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getWalletLedger(req, res) {
  try {
    const { user_id, from, to, type } = req.query;
    let query = db('wallet_transactions')
      .leftJoin('wallets', 'wallet_transactions.wallet_id', 'wallets.id');
    if (user_id) query = query.where('wallets.user_id', user_id);
    if (type) query = query.where('wallet_transactions.type', type);
    if (from) query = query.where('wallet_transactions.created_at', '>=', from);
    if (to) query = query.where('wallet_transactions.created_at', '<=', to);
    const transactions = await query.select('wallet_transactions.*')
      .orderBy('wallet_transactions.created_at', 'desc');
    res.json({ success: true, data: transactions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getGstReport(req, res) {
  try {
    const { from, to } = req.query;
    let query = db('bookings').where({ status: 'confirmed' })
      .leftJoin('hotels', 'bookings.hotel_id', 'hotels.id')
      .leftJoin('agents', 'bookings.agent_id', 'agents.user_id');
    if (from) query = query.where('bookings.created_at', '>=', from);
    if (to) query = query.where('bookings.created_at', '<=', to);
    const report = await query.select(
      'bookings.booking_id', 'bookings.total_amount',
      'hotels.name as hotel_name',
      'agents.gst_number as agent_gst',
      db.raw('bookings.total_amount * 0.18 as gst_amount')
    );
    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}


async function getOccupancyReport(req, res) {
  try {
    const { hotel_id, from, to } = req.query;
    let query = db('bookings').whereIn('status', ['confirmed', 'checked_in'])
      .leftJoin('rooms', 'bookings.room_id', 'rooms.id');
    if (hotel_id) query = query.where('bookings.hotel_id', hotel_id);
    if (from) query = query.where('bookings.check_in_date', '>=', from);
    if (to) query = query.where('bookings.check_out_date', '<=', to);
    const report = await query
      .select('rooms.room_name', 'rooms.total_inventory')
      .sum('bookings.number_of_rooms as rooms_booked')
      .groupBy('rooms.id', 'rooms.room_name', 'rooms.total_inventory');
    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getRevenueReport(req, res) {
  try {
    const { from, to, group_by = 'month' } = req.query;
    let query = db('bookings').where({ status: 'confirmed' });
    if (from) query = query.where('bookings.created_at', '>=', from);
    if (to) query = query.where('bookings.created_at', '<=', to);
    let groupExpr = group_by === 'day' ? 'DATE(created_at)' : "TO_CHAR(created_at, 'YYYY-MM')";
    const report = await query
      .select(db.raw(`${groupExpr} as period`))
      .sum('total_amount as revenue')
      .count('* as bookings')
      .groupByRaw(groupExpr)
      .orderByRaw(groupExpr);
    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getBookingReport, getCancellationReport, getWalletLedger, getGstReport, getOccupancyReport, getRevenueReport };
