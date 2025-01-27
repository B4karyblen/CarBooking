export type SeatStatus = 'available' | 'selected' | 'reserved' | 'premium';

export interface SeatPosition {
  row: number;
  column: number;
}

export interface Seat extends SeatPosition {
  id: string;
  status: SeatStatus;
  price: number;
  isPremium?: boolean;
  isAisle?: boolean;
}

export interface SeatLayout {
  rows: number;
  columns: number;
  seats: Seat[];
  aisleAfterColumn?: number;
}
