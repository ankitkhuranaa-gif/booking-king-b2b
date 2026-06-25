const db = require('../config/database');

async function getBalance(req, res) {
  try {
    const wallet = await db('wallets').where({ user_id: req.user.id }).first();
    if (!wallet) return res.status(404).json({ success: false, error: 'Wallet not found' });
    res.json({ success: true, data: { balance: wallet.balance, credit_limit: wallet.credit_limit, wallet_id: wallet.id } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getTransactions(req, res) {
  try {
    const { page = 1, limit = 20, type } = req.query;
    const wallet = await db('wallets').where({ user_id: req.user.id }).first();
    if (!wallet) return res.status(404).json({ success: false, error: 'Wallet not found' });
    let query = db('wallet_transactions').where({ wallet_id: wallet.id });
    if (type) query = query.where({ type });
    const transactions = await query.orderBy('created_at', 'desc').limit(limit).offset((page - 1) * limit);
    const [{ count }] = await db('wallet_transactions').where({ wallet_id: wallet.id }).count();
    res.json({ success: true, data: { transactions, total: parseInt(count), page: parseInt(page), limit: parseInt(limit) } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function initiateRecharge(req, res) {
  try {
    const { amount, payment_method } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ success: false, error: 'Invalid amount' });
    const wallet = await db('wallets').where({ user_id: req.user.id }).first();
    if (!wallet) {
      await db('wallets').insert({ user_id: req.user.id, balance: 0, credit_limit: 0 });
    }
    await db('wallets').where({ user_id: req.user.id }).increment('balance', amount);
    const updatedWallet = await db('wallets').where({ user_id: req.user.id }).first();
    await db('wallet_transactions').insert({
      wallet_id: updatedWallet.id, type: 'credit', amount,
      description: `Recharge via ${payment_method || 'manual'}`, reference_id: null
    });
    res.json({ success: true, data: { message: 'Recharge successful', balance: updatedWallet.balance + amount } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function adjustBalance(req, res) {
  try {
    const { user_id, amount, type, description } = req.body;
    const wallet = await db('wallets').where({ user_id }).first();
    if (!wallet) return res.status(404).json({ success: false, error: 'Wallet not found' });
    if (type === 'credit') {
      await db('wallets').where({ user_id }).increment('balance', amount);
    } else {
      await db('wallets').where({ user_id }).decrement('balance', amount);
    }
    await db('wallet_transactions').insert({
      wallet_id: wallet.id, type, amount, description: description || 'Admin adjustment'
    });
    res.json({ success: true, data: { message: 'Balance adjusted successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function setCreditLimit(req, res) {
  try {
    const { user_id, credit_limit } = req.body;
    const [wallet] = await db('wallets').where({ user_id }).update({ credit_limit }).returning('*');
    if (!wallet) return res.status(404).json({ success: false, error: 'Wallet not found' });
    res.json({ success: true, data: { message: 'Credit limit updated', credit_limit: wallet.credit_limit } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { getBalance, getTransactions, initiateRecharge, adjustBalance, setCreditLimit };
