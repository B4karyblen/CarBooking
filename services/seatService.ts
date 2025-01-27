import type { Trip, TripSeat } from '@/types/trip';

const ROWS = 10;
const COLS = 4;

export const generateSeatsForTrip = (trip: Trip): TripSeat[] => {
  const seats: TripSeat[] = [];
  
  for (let row = 1; row <= ROWS; row++) {
    for (let col = 1; col <= COLS; col++) {
      const seatId = `${row}${String.fromCharCode(64 + col)}`;
      seats.push({
        id: seatId,
        row,
        column: col,
        status: 'disponible',
        isPremium: row <= 2 // First two rows are premium
      });
    }
  }
  
  return seats;
};

export const reserveSeats = async (
  tripId: string,
  seatIds: string[],
  passengerDetails: {
    name: string;
    email: string;
    phone: string;
  }
): Promise<boolean> => {
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return true;
  } catch (error) {
    console.error('Error reserving seats:', error);
    return false;
  }
};

export const getTripSeats = async (tripId: string): Promise<TripSeat[]> => {
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    const seats = generateSeatsForTrip({ id: tripId } as Trip);
    
    // Randomly mark some seats as reserved for demo
    return seats.map(seat => ({
      ...seat,
      status: Math.random() > 0.8 ? 'reservé' : 'disponible'
    }));
  } catch (error) {
    console.error('Error getting trip seats:', error);
    return [];
  }
};
