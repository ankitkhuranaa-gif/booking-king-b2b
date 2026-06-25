function generateBookingId() {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
  return `BK-${year}-${random}`;
}
function generateVoucherNumber(bookingId) { return `VCH-${bookingId.replace('BK-', '')}`; }
function calculateNights(checkIn, checkOut) { return Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)); }
function formatCurrency(amount) { return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount); }
module.exports = { generateBookingId, generateVoucherNumber, calculateNights, formatCurrency };
