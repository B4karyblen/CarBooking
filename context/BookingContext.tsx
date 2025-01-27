import React from 'react';
import type { Trip } from '@/types/trip';
import type { Seat } from '@/types/seat';

interface BookingState {
  selectedTrip: Trip | null;
  selectedSeats: Seat[];
  bookingReference: string | null;
  paymentStatus: 'pending' | 'processing' | 'completed' | 'failed';
}

interface BookingContextType extends BookingState {
  setSelectedTrip: (trip: Trip | null) => void;
  setSelectedSeats: (seats: Seat[]) => void;
  setBookingReference: (reference: string | null) => void;
  setPaymentStatus: (status: BookingState['paymentStatus']) => void;
  clearBooking: () => void;
}

const initialState: BookingState = {
  selectedTrip: null,
  selectedSeats: [],
  bookingReference: null,
  paymentStatus: 'pending',
};

export const BookingContext = React.createContext<BookingContextType>({
  ...initialState,
  setSelectedTrip: () => {},
  setSelectedSeats: () => {},
  setBookingReference: () => {},
  setPaymentStatus: () => {},
  clearBooking: () => {},
});

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = React.useState<BookingState>(initialState);

  const setSelectedTrip = (trip: Trip | null) => {
    setState((prev) => ({ ...prev, selectedTrip: trip }));
  };

  const setSelectedSeats = (seats: Seat[]) => {
    setState((prev) => ({ ...prev, selectedSeats: seats }));
  };

  const setBookingReference = (reference: string | null) => {
    setState((prev) => ({ ...prev, bookingReference: reference }));
  };

  const setPaymentStatus = (status: BookingState['paymentStatus']) => {
    setState((prev) => ({ ...prev, paymentStatus: status }));
  };

  const clearBooking = () => {
    setState(initialState);
  };

  return (
    <BookingContext.Provider
      value={{
        ...state,
        setSelectedTrip,
        setSelectedSeats,
        setBookingReference,
        setPaymentStatus,
        clearBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = React.useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
