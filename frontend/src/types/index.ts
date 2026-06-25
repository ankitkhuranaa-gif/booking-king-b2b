export interface User {
  id: string;
  email: string;
  role: 'admin' | 'agent' | 'hotelier';
  name: string;
  phone: string;
  status: 'active' | 'pending' | 'rejected' | 'suspended';
  createdAt: string;
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  starCategory: number;
  contactPerson: string;
  phone: string;
  email: string;
  images: string[];
  amenities: string[];
  status: 'active' | 'inactive';
}

export interface Room {
  id: string;
  hotelId: string;
  type: 'Standard' | 'Deluxe' | 'Super Deluxe' | 'Suite';
  totalRooms: number;
  availableRooms: number;
  basePrice: number;
  amenities: string[];
}

export interface Booking {
  id: string;
  agentId: string;
  hotelId: string;
  hotelName: string;
  guestName: string;
  guestPhone: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  adults: number;
  children: number;
  mealPlan: 'EP' | 'CP' | 'MAP' | 'AP';
  totalAmount: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  voucherId?: string;
  createdAt: string;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  creditLimit: number;
  usedCredit: number;
}

export interface Transaction {
  id: string;
  walletId: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  referenceId?: string;
  createdAt: string;
}

export interface Voucher {
  id: string;
  bookingId: string;
  voucherNumber: string;
  guestName: string;
  hotelName: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  mealPlan: string;
  qrCode: string;
  status: 'active' | 'used' | 'cancelled';
}
