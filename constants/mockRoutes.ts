import { LocationId } from './locations';

export interface Route {
  id: string;
  from: LocationId;
  to: LocationId;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  busType: 'standard' | 'premium' | 'vip';
  company: string;
}

export const MOCK_ROUTES: Route[] = [
  {
    id: 'bko-kay-1',
    from: 'bamako',
    to: 'kayes',
    departureTime: '08:00',
    arrivalTime: '14:00',
    price: 12000,
    availableSeats: 25,
    busType: 'standard',
    company: 'SMTS',
  },
  {
    id: 'bko-seg-1',
    from: 'bamako',
    to: 'segou',
    departureTime: '09:30',
    arrivalTime: '13:30',
    price: 8000,
    availableSeats: 15,
    busType: 'premium',
    company: 'Binke Transport',
  },
  {
    id: 'bko-sik-1',
    from: 'bamako',
    to: 'sikasso',
    departureTime: '07:00',
    arrivalTime: '14:00',
    price: 10000,
    availableSeats: 20,
    busType: 'standard',
    company: 'Africa Tours',
  },
  {
    id: 'sik-bko-1',
    from: 'sikasso',
    to: 'bamako',
    departureTime: '06:00',
    arrivalTime: '13:00',
    price: 10000,
    availableSeats: 30,
    busType: 'vip',
    company: 'SMTS',
  },
  {
    id: 'bko-mop-1',
    from: 'bamako',
    to: 'mopti',
    departureTime: '06:30',
    arrivalTime: '15:30',
    price: 15000,
    availableSeats: 10,
    busType: 'premium',
    company: 'Binke Transport',
  },
  {
    id: 'kay-bko-1',
    from: 'kayes',
    to: 'bamako',
    departureTime: '07:00',
    arrivalTime: '13:00',
    price: 12000,
    availableSeats: 18,
    busType: 'standard',
    company: 'Africa Tours',
  },
  {
    id: 'seg-bko-1',
    from: 'segou',
    to: 'bamako',
    departureTime: '14:00',
    arrivalTime: '18:00',
    price: 8000,
    availableSeats: 22,
    busType: 'standard',
    company: 'SMTS',
  },
  {
    id: 'mop-bko-1',
    from: 'mopti',
    to: 'bamako',
    departureTime: '05:00',
    arrivalTime: '14:00',
    price: 15000,
    availableSeats: 12,
    busType: 'vip',
    company: 'Binke Transport',
  },
];

export const filterRoutes = (fromLocation?: LocationId, toLocation?: LocationId) => {
  return MOCK_ROUTES.filter(route => {
    if (fromLocation && toLocation) {
      return route.from === fromLocation && route.to === toLocation;
    }
    if (fromLocation) {
      return route.from === fromLocation;
    }
    if (toLocation) {
      return route.to === toLocation;
    }
    return true;
  });
};
