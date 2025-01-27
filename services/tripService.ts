import { TRANSPORT_COMPANIES } from '../constants/locations';

export type Trip = {
  id: string;
  from: string;
  to: string;
  companyId: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  busType: string;
};

export type SearchTripsParams = {
  from: string;
  to: string;
  date: Date;
  companyId?: string;
};

const generateTimeSlots = (date: Date) => {
  const times = [];
  let currentHour = 6; // Start at 6 AM

  while (currentHour <= 22) { // Until 10 PM
    const departureTime = new Date(date);
    departureTime.setHours(currentHour, Math.random() > 0.5 ? 0 : 30, 0);
    
    const duration = Math.floor(Math.random() * 4) + 2; // 2-6 hours
    const arrivalTime = new Date(departureTime);
    arrivalTime.setHours(departureTime.getHours() + duration);

    times.push({
      departure: departureTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
      arrival: arrivalTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
    });

    currentHour += Math.random() > 0.5 ? 1 : 2;
  }

  return times;
};

const BUS_TYPES = ['Standard', 'Premium', 'VIP', 'Express'];

export const searchTrips = async (params: SearchTripsParams): Promise<Trip[]> => {
  const { from, to, date, companyId } = params;
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const timeSlots = generateTimeSlots(date);
  const companies = companyId
    ? TRANSPORT_COMPANIES.filter(c => c.id === companyId)
    : TRANSPORT_COMPANIES;

  return timeSlots.flatMap((timeSlot) => 
    companies.map((company) => ({
      id: `${Math.random().toString(36).substr(2, 9)}`,
      from,
      to,
      companyId: company.id,
      departureTime: timeSlot.departure,
      arrivalTime: timeSlot.arrival,
      price: Math.floor(Math.random() * 50) + 50,
      availableSeats: Math.floor(Math.random() * 20) + 1,
      totalSeats: 40,
      busType: BUS_TYPES[Math.floor(Math.random() * BUS_TYPES.length)],
    }))
  );
};
