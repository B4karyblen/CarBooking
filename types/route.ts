import type { TicketParams } from './ticket';

// Define the structure of our app's routes and their parameters
export type AppRoutes = {
  index: undefined;
  confirmation: {
    busNumber?: string;
    departureTime?: string;
    arrivalTime?: string;
    from?: string;
    to?: string;
    selectedSeats?: string;
    totalPrice?: string;
    tripId?: string;
  };
  'ticket/index': TicketParams;
  'ticket/invalid': undefined;
  '(app)': undefined;
};

// Declare the global namespace for type safety
declare global {
  namespace ReactNavigation {
    interface RootParamList extends AppRoutes {}
  }
}
