export type Category = 'Todos' | 'Entrantes' | 'Principales' | 'Postres' | 'Bebidas';

export interface Dish {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  imageUrl: string;
  isSoldOut: boolean;
  isRecommended: boolean;
  isBestSeller: boolean;
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
  position: { x: number; y: number };
}

export interface Reservation {
  id: string;
  customerName: string;
  contact: string;
  peopleCount: number;
  tableId: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  endTime: string; // HH:mm
  createdAt: string;
}
