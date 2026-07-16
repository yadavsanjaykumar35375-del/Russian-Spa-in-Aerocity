export type Theme = 'light' | 'dark';

export interface SpaService {
  id: string;
  name: string;
  duration: number; // in minutes
  basePrice: number; // in INR
  description: string;
  benefits: string[];
  iconName: string;
  category: 'massage' | 'therapy' | 'steam' | 'package';
  popular?: boolean;
  imageUrl?: string;
  demandStatus?: 'Top Rated' | 'Specialist';
}

export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  duration: number;
  description: string;
}

export interface Appointment {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  addonsSelected: string[];
  date: string;
  timeSlot: string;
  totalPrice: number;
  totalDuration: number;
  specialRequests?: string;
  status: 'confirmed' | 'pending' | 'completed';
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number; // 1-5
  comment: string;
  serviceUsed: string;
  date: string;
}
