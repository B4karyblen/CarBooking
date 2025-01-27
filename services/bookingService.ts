import { processPayment, PaymentDetails } from './paymentService';
import { sendNotification, NOTIFICATION_TEMPLATES } from './notificationService';
import { Trip } from './tripService';
import type { TripSeat } from '@/types/trip';

export interface BookingDetails {
  tripId: string;
  seats: string[];
  passengerDetails: {
    name: string;
    email: string;
    phone: string;
  };
  paymentDetails: PaymentDetails;
}

export interface Booking {
  id: string;
  tripId: string;
  seats: string[];
  status: BookingStatus;
  passengerDetails: {
    name: string;
    email: string;
    phone: string;
  };
  paymentDetails: {
    amount: number;
    transactionId?: string;
    method: string;
    status: 'pending' | 'completed' | 'failed';
    timestamp?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

// In-memory storage for bookings
const bookings = new Map<string, Booking>();

// Generate a unique booking ID
const generateBookingId = () => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 7);
  return `BK${timestamp}${random}`.toUpperCase();
};

// Create a new booking
export const createBooking = async (details: BookingDetails): Promise<Booking> => {
  const bookingId = generateBookingId();
  
  // Process payment
  const paymentResult = await processPayment(details.paymentDetails);
  
  if (!paymentResult.success) {
    throw new Error(paymentResult.error || 'Payment failed');
  }

  // Create booking record
  const booking: Booking = {
    id: bookingId,
    tripId: details.tripId,
    seats: details.seats,
    status: 'confirmed',
    passengerDetails: details.passengerDetails,
    paymentDetails: {
      amount: details.paymentDetails.amount,
      method: details.paymentDetails.method,
      transactionId: paymentResult.transactionId,
      status: 'completed',
      timestamp: paymentResult.timestamp,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Store booking
  bookings.set(bookingId, booking);

  // Send notifications
  await Promise.all([
    // Send booking confirmation email
    sendNotification({
      type: 'email',
      to: details.passengerDetails.email,
      templateId: NOTIFICATION_TEMPLATES.BOOKING_CONFIRMATION,
      data: {
        bookingId,
        passengerName: details.passengerDetails.name,
        // Add other booking details
      },
    }),
    // Send SMS notification
    sendNotification({
      type: 'sms',
      to: details.passengerDetails.phone,
      templateId: NOTIFICATION_TEMPLATES.BOOKING_CONFIRMATION,
      data: {
        bookingId,
        passengerName: details.passengerDetails.name,
        // Add other booking details
      },
    }),
  ]);

  return booking;
};

// Get booking by ID
export const getBooking = (bookingId: string): Booking | undefined => {
  return bookings.get(bookingId);
};

// Get all bookings for a passenger
export const getPassengerBookings = (phone: string): Booking[] => {
  return Array.from(bookings.values())
    .filter(booking => booking.passengerDetails.phone === phone)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

// Cancel booking
export const cancelBooking = async (bookingId: string): Promise<boolean> => {
  const booking = bookings.get(bookingId);
  
  if (!booking) {
    throw new Error('Booking not found');
  }

  if (booking.status === 'completed') {
    throw new Error('Cannot cancel a completed booking');
  }

  // Update booking status
  booking.status = 'cancelled';
  booking.updatedAt = new Date().toISOString();
  bookings.set(bookingId, booking);

  // Send cancellation notification
  await sendNotification({
    type: 'email',
    to: booking.passengerDetails.email,
    templateId: 'booking_cancelled',
    data: {
      bookingId,
      passengerName: booking.passengerDetails.name,
      // Add other booking details
    },
  });

  return true;
};

// Schedule booking reminders
export const scheduleBookingReminders = async (booking: Booking) => {
  // In a real implementation, this would use a job queue
  // For now, we'll just simulate sending a reminder
  setTimeout(async () => {
    await sendNotification({
      type: 'email',
      to: booking.passengerDetails.email,
      templateId: NOTIFICATION_TEMPLATES.BOOKING_REMINDER,
      data: {
        bookingId: booking.id,
        passengerName: booking.passengerDetails.name,
        // Add other booking details
      },
    });
  }, 24 * 60 * 60 * 1000); // 24 hours before trip
};
