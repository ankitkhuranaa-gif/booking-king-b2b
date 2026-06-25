import { create } from 'zustand';

interface BookingState {
  searchParams: any;
  searchResults: any[];
  isSearching: boolean;
  selectedHotel: any;
  setSearchParams: (params: any) => void;
  setSearchResults: (results: any[]) => void;
  setIsSearching: (searching: boolean) => void;
  setSelectedHotel: (hotel: any) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  searchParams: null,
  searchResults: [],
  isSearching: false,
  selectedHotel: null,
  setSearchParams: (searchParams) => set({ searchParams }),
  setSearchResults: (searchResults) => set({ searchResults }),
  setIsSearching: (isSearching) => set({ isSearching }),
  setSelectedHotel: (selectedHotel) => set({ selectedHotel }),
  resetBooking: () => set({ selectedHotel: null, searchResults: [] }),
}));
