export interface TripTime {
  departure: string;
  arrival: string;
  duration: string;
}

export interface TripLocation {
  city: string;
  terminal: string;
  address: string;
}

export interface TripPrice {
  amount: number;
  currency: string;
  discount?: number;
}

export interface TripSeat {
  id: string;
  row: number;
  number: string;
  isOccupied: boolean;
  isPremium: boolean;
  price: number;
  features: string[];
}

export interface Trip {
  id: string;
  departureLocation: TripLocation;
  arrivalLocation: TripLocation;
  time: TripTime;
  price: TripPrice;
  availableSeats: number;
  busType: string;
  features: string[];
  seats: TripSeat[];
}
