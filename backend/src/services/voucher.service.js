const db = require('../config/database');
async function generateVoucher(bookingId) {
  try {
    const booking = await db('bookings').where('bookings.id', bookingId).join('hotels', 'bookings.hotel_id', 'hotels.id').join('rooms', 'bookings.room_id', 'rooms.id').join('agents', 'bookings.agent_id', 'agents.id').select('bookings.*', 'hotels.name as hotel_name', 'hotels.address as hotel_address', 'hotels.contact_phone as hotel_phone', 'rooms.room_name', 'agents.company_name as agent_name').first();
    if (!booking) return null;
    const guests = JSON.parse(booking.guests || '[]');
    const voucherNumber = `VCH-${booking.booking_id.replace('BK-', '')}`;
    const [voucher] = await db('vouchers').insert({ booking_id: bookingId, voucher_number: voucherNumber, agent_name: booking.agent_name, hotel_name: booking.hotel_name, hotel_address: booking.hotel_address, hotel_phone: booking.hotel_phone, guest_names: guests.map(g => g.name), room_details: `${booking.room_name} x ${booking.number_of_rooms}`, check_in_date: booking.check_in_date, check_out_date: booking.check_out_date, meal_plan: booking.meal_plan, number_of_rooms: booking.number_of_rooms, number_of_nights: booking.number_of_nights, special_requests: booking.special_requests, emergency_contact: '+91-1800-XXX-XXXX', terms_and_conditions: 'Standard terms apply.' }).returning('*');
    return voucher;
  } catch (error) { console.error('Generate voucher error:', error); return null; }
}
async function generateVoucherPdf(voucher) { return `/uploads/vouchers/${voucher.voucher_number}.pdf`; }
module.exports = { generateVoucher, generateVoucherPdf };
