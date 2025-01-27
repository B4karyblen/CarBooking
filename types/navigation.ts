export type RootStackParamList = {
  Home: undefined;
  Search: {
    from?: string;
    to?: string;
    date?: string;
  };
  BusList: {
    from: string;
    to: string;
    date: string;
  };
  SeatSelection: {
    busId: string;
    busName: string;
    departureTime: string;
    arrivalTime: string;
    date: string;
    price: number;
  };
  Ticket: {
    ticketNumber: string;
    busName: string;
    departureTime: string;
    arrivalTime: string;
    date: string;
    seatNumber: string;
    passengerName: string;
  };
};
