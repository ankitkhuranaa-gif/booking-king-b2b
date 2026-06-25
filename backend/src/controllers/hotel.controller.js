const db = require('../config/database');

async function searchHotels(req, res) {
  try {
    const { city, check_in, check_out, rooms, guests } = req.query;
    let query = db('hotels').where({ status: 'active' });
    if (city) query = query.where('city', 'ilike', `%${city}%`);
    const hotels = await query.select('*');
    res.json({ success: true, data: { hotels, filters: { city, check_in, check_out, rooms, guests } } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getHotelById(req, res) {
  try {
    const hotel = await db('hotels').where({ id: req.params.id }).first();
    if (!hotel) return res.status(404).json({ success: false, error: 'Hotel not found' });
    const rooms = await db('rooms').where({ hotel_id: hotel.id, is_active: true });
    res.json({ success: true, data: { ...hotel, rooms } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function getHotelRooms(req, res) {
  try {
    const rooms = await db('rooms').where({ hotel_id: req.params.id, is_active: true });
    res.json({ success: true, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function checkAvailability(req, res) {
  try {
    const { hotel_id, room_id, check_in, check_out, rooms_required } = req.body;
    const room = await db('rooms').where({ id: room_id, hotel_id }).first();
    if (!room) return res.status(404).json({ success: false, error: 'Room not found' });
    const conflicting = await db('bookings')
      .where({ room_id, hotel_id })
      .whereIn('status', ['confirmed', 'pending'])
      .where('check_in_date', '<', check_out)
      .where('check_out_date', '>', check_in)
      .sum('number_of_rooms as booked');
    const booked = parseInt(conflicting[0].booked) || 0;
    const available = room.total_inventory - booked;
    const isAvailable = available >= (rooms_required || 1);
    res.json({ success: true, data: { available, isAvailable, room_id, hotel_id } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function createHotel(req, res) {
  try {
    const { name, city, state, address, contact_phone, contact_email, star_rating, amenities, description } = req.body;
    const [hotel] = await db('hotels').insert({
      hotelier_id: req.user.id, name, city, state, address, contact_phone, contact_email,
      star_rating, amenities: JSON.stringify(amenities || []), description, status: 'active'
    }).returning('*');
    res.status(201).json({ success: true, data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function updateHotel(req, res) {
  try {
    const [hotel] = await db('hotels').where({ id: req.params.id, hotelier_id: req.user.id })
      .update({ ...req.body, updated_at: new Date() }).returning('*');
    if (!hotel) return res.status(404).json({ success: false, error: 'Hotel not found' });
    res.json({ success: true, data: hotel });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function deleteHotel(req, res) {
  try {
    const deleted = await db('hotels').where({ id: req.params.id, hotelier_id: req.user.id }).update({ status: 'inactive' });
    if (!deleted) return res.status(404).json({ success: false, error: 'Hotel not found' });
    res.json({ success: true, data: { message: 'Hotel deleted successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function addRoom(req, res) {
  try {
    const { room_name, room_type, base_price, max_occupancy, total_inventory, amenities, meal_plan } = req.body;
    const [room] = await db('rooms').insert({
      hotel_id: req.params.id, room_name, room_type, base_price, max_occupancy,
      total_inventory, amenities: JSON.stringify(amenities || []), meal_plan, is_active: true
    }).returning('*');
    res.status(201).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function updateRoom(req, res) {
  try {
    const [room] = await db('rooms').where({ id: req.params.roomId, hotel_id: req.params.id })
      .update({ ...req.body, updated_at: new Date() }).returning('*');
    if (!room) return res.status(404).json({ success: false, error: 'Room not found' });
    res.json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

async function deleteRoom(req, res) {
  try {
    const deleted = await db('rooms').where({ id: req.params.roomId, hotel_id: req.params.id }).update({ is_active: false });
    if (!deleted) return res.status(404).json({ success: false, error: 'Room not found' });
    res.json({ success: true, data: { message: 'Room deleted successfully' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}

module.exports = { searchHotels, getHotelById, getHotelRooms, checkAvailability, createHotel, updateHotel, deleteHotel, addRoom, updateRoom, deleteRoom };
