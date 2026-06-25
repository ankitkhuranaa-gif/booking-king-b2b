const db = require('../config/database');

async function getContracts(req, res) {
  try {
    const { hotel_id, status, page = 1, limit = 20 } = req.query;
    let query = db('contracts');
    if (hotel_id) query = query.where({ hotel_id });
    if (status) query = query.where({ status });
    if (req.user.role === 'hotelier') {
      query = query.whereIn('hotel_id',
        db('hotels').where({ hotelier_id: req.user.id }).select('id')
      );
    }
    const contracts = await query.orderBy('created_at', 'desc')
      .limit(limit).offset((page - 1) * limit);
    res.json({ success: true, data: contracts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getContractById(req, res) {
  try {
    const contract = await db('contracts').where({ id: req.params.id }).first();
    if (!contract) return res.status(404).json({ success: false, error: 'Contract not found' });
    const blackoutDates = await db('blackout_dates').where({ contract_id: contract.id });
    res.json({ success: true, data: { ...contract, blackout_dates: blackoutDates } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}


async function createContract(req, res) {
  try {
    const { hotel_id, room_id, start_date, end_date, contracted_rate, allotment, cancellation_policy } = req.body;
    const [contract] = await db('contracts').insert({
      hotel_id, room_id, start_date, end_date, contracted_rate,
      allotment, cancellation_policy, status: 'active', created_by: req.user.id
    }).returning('*');
    res.status(201).json({ success: true, data: contract });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function updateContract(req, res) {
  try {
    const [contract] = await db('contracts').where({ id: req.params.id })
      .update({ ...req.body, updated_at: new Date() }).returning('*');
    if (!contract) return res.status(404).json({ success: false, error: 'Contract not found' });
    res.json({ success: true, data: contract });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function deleteContract(req, res) {
  try {
    const deleted = await db('contracts').where({ id: req.params.id })
      .update({ status: 'inactive' });
    if (!deleted) return res.status(404).json({ success: false, error: 'Contract not found' });
    res.json({ success: true, data: { message: 'Contract deleted successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function addBlackoutDate(req, res) {
  try {
    const { start_date, end_date, reason } = req.body;
    const [blackout] = await db('blackout_dates').insert({
      contract_id: req.params.id, start_date, end_date, reason
    }).returning('*');
    res.status(201).json({ success: true, data: blackout });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function removeBlackoutDate(req, res) {
  try {
    const deleted = await db('blackout_dates')
      .where({ id: req.params.blackoutId, contract_id: req.params.id }).delete();
    if (!deleted) return res.status(404).json({ success: false, error: 'Blackout date not found' });
    res.json({ success: true, data: { message: 'Blackout date removed' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getContracts, getContractById, createContract, updateContract, deleteContract, addBlackoutDate, removeBlackoutDate };
