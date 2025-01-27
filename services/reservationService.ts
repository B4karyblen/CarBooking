import { Trip, TripSeat } from '@/types/trip';

interface ReservationPayload {
  tripId: string;
  seatIds: string[];
  passengerDetails: {
    name: string;
    email: string;
    phone: string;
  };
}

interface ReservationResponse {
  success: boolean;
  bookingReference: string;
  reservedSeats: TripSeat[];
  error?: string;
}

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock reservation data
const mockReservations = new Map<string, ReservationPayload>();

export const reserveSeats = async (payload: ReservationPayload): Promise<ReservationResponse> => {
  try {
    // Simulate API delay
    await delay(1500);

    // Validate payload
    if (!payload.tripId || !payload.seatIds.length || !payload.passengerDetails) {
      throw new Error('Invalid reservation payload');
    }

    // Generate booking reference
    const bookingReference = Array.from({ length: 8 }, () => 
      '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 36)]
    ).join('');

    // Store reservation
    mockReservations.set(bookingReference, payload);

    // Return success response
    return {
      success: true,
      bookingReference,
      reservedSeats: payload.seatIds.map(id => {
        // Extract row and column from seat ID (assuming format like "A1", "B2", etc.)
        const row = parseInt(id.slice(1)) || 1;
        const column = id.charCodeAt(0) - 65 + 1; // Convert A->1, B->2, etc.
        
        return {
          id,
          row,
          column,
          status: 'reservé' as const,
          isPremium: Math.random() > 0.7,
        };
      }),
    };
  } catch (error) {
    console.error('Erreur de réservation:', error);
    return {
      success: false,
      bookingReference: '',
      reservedSeats: [],
      error: error instanceof Error ? error.message : `Une erreur s’est produite lors de la reservation`,
    };
  }
};

export const getReservation = async (bookingReference: string): Promise<ReservationPayload | null> => {
  // Simulate API delay
  await delay(1000);

  return mockReservations.get(bookingReference) || null;
};

export const cancelReservation = async (bookingReference: string): Promise<boolean> => {
  try {
    // Simulate API delay
    await delay(1000);

    return mockReservations.delete(bookingReference);
  } catch (error) {
    console.error('Error canceling reservation:', error);
    return false;
  }
};
