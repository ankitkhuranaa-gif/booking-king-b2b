const db = require('../config/database');

async function getDashboard(req, res) {
  try {
    const [agents] = await db('users').where({ role: 'agent' }).count();
    const [hoteliers] = await db('users').where({ role: 'hotelier' }).count();
    const [bookings] = await db('bookings').count();
    const [revenue] = await db('bookings').where({ status: 'confirmed' }).sum('total_amount as total');
    res.json({ success: true, data: {
      totalAgents: parseInt(agents.count),
      totalHoteliers: parseInt(hoteliers.count),
      totalBookings: parseInt(bookings.count),
      totalRevenue: parseFloat(revenue.total) || 0
    }});
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getAgents(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = db('users').where({ role: 'agent' })
      .leftJoin('agents', 'users.id', 'agents.user_id');
    if (status) query = query.where('users.status', status);
    const agents = await query.select('users.*', 'agents.company_name', 'agents.gst_number')
      .limit(limit).offset((page - 1) * limit);
    res.json({ success: true, data: agents });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}


async function approveAgent(req, res) {
  try {
    const [user] = await db('users').where({ id: req.params.id, role: 'agent' })
      .update({ status: 'active' }).returning('*');
    if (!user) return res.status(404).json({ success: false, error: 'Agent not found' });
    res.json({ success: true, data: { message: 'Agent approved', user } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function rejectAgent(req, res) {
  try {
    const { reason } = req.body;
    const [user] = await db('users').where({ id: req.params.id, role: 'agent' })
      .update({ status: 'rejected', rejection_reason: reason }).returning('*');
    if (!user) return res.status(404).json({ success: false, error: 'Agent not found' });
    res.json({ success: true, data: { message: 'Agent rejected', user } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function suspendAgent(req, res) {
  try {
    const [user] = await db('users').where({ id: req.params.id, role: 'agent' })
      .update({ status: 'suspended' }).returning('*');
    if (!user) return res.status(404).json({ success: false, error: 'Agent not found' });
    res.json({ success: true, data: { message: 'Agent suspended', user } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getHoteliers(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = db('users').where({ role: 'hotelier' })
      .leftJoin('hoteliers', 'users.id', 'hoteliers.user_id');
    if (status) query = query.where('users.status', status);
    const hoteliers = await query.select('users.*', 'hoteliers.company_name')
      .limit(limit).offset((page - 1) * limit);
    res.json({ success: true, data: hoteliers });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function approveHotelier(req, res) {
  try {
    const [user] = await db('users').where({ id: req.params.id, role: 'hotelier' })
      .update({ status: 'active' }).returning('*');
    if (!user) return res.status(404).json({ success: false, error: 'Hotelier not found' });
    res.json({ success: true, data: { message: 'Hotelier approved', user } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}


async function rejectHotelier(req, res) {
  try {
    const { reason } = req.body;
    const [user] = await db('users').where({ id: req.params.id, role: 'hotelier' })
      .update({ status: 'rejected', rejection_reason: reason }).returning('*');
    if (!user) return res.status(404).json({ success: false, error: 'Hotelier not found' });
    res.json({ success: true, data: { message: 'Hotelier rejected', user } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getAllBookings(req, res) {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = db('bookings')
      .leftJoin('hotels', 'bookings.hotel_id', 'hotels.id')
      .leftJoin('users', 'bookings.agent_id', 'users.id');
    if (status) query = query.where('bookings.status', status);
    const bookings = await query
      .select('bookings.*', 'hotels.name as hotel_name', 'users.name as agent_name')
      .orderBy('bookings.created_at', 'desc')
      .limit(limit).offset((page - 1) * limit);
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getSalesReport(req, res) {
  try {
    const { from, to } = req.query;
    let query = db('bookings').where({ status: 'confirmed' });
    if (from) query = query.where('created_at', '>=', from);
    if (to) query = query.where('created_at', '<=', to);
    const [totals] = await query.clone().sum('total_amount as revenue').count('* as count');
    const daily = await query.select(db.raw('DATE(created_at) as date'))
      .sum('total_amount as revenue').count('* as bookings')
      .groupByRaw('DATE(created_at)').orderByRaw('DATE(created_at)');
    res.json({ success: true, data: { summary: totals, daily } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getCommissionReport(req, res) {
  try {
    const { from, to } = req.query;
    let query = db('bookings').where({ status: 'confirmed' })
      .leftJoin('users', 'bookings.agent_id', 'users.id');
    if (from) query = query.where('bookings.created_at', '>=', from);
    if (to) query = query.where('bookings.created_at', '<=', to);
    const report = await query
      .select('users.name as agent_name', 'users.id as agent_id')
      .sum('bookings.total_amount as total_sales')
      .count('bookings.id as booking_count')
      .groupBy('users.id', 'users.name');
    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getDashboard, getAgents, approveAgent, rejectAgent, suspendAgent, getHoteliers, approveHotelier, rejectHotelier, getAllBookings, getSalesReport, getCommissionReport };
