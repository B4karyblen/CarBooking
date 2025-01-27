import { Route } from 'expo-router/build/Route';

declare global {
  namespace ReactNavigation {
    interface RootParamList {
      '/(tabs)/booking/confirmation': {
        selectedSeats: string;
        totalPrice: string;
        tripId: string;
      };
      '/(tabs)/payment/index': {
        selectedSeats: string;
        totalPrice: string;
        tripId: string;
      };
      '/(tabs)/seat-selection/index': {
        tripId: string;
      };
      '/(tabs)/ticket/index': {
        ticketNumber: string;
        paymentStatus: string;
        amount: string;
      };
    }
  }
}

const routes = {
  tabs: {
    index: '/(tabs)',
    search: '/(tabs)/search',
    trips: '/(tabs)/trips',
    seatSelection: '/(tabs)/seat-selection/index',
    payment: '/(tabs)/payment/index',
    ticket: '/(tabs)/ticket/index',
    bookings: '/(tabs)/bookings',
    profile: '/(tabs)/profile',
  },
  auth: {
    login: '/auth/login',
    register: '/auth/register',
  },
};

export default routes;
