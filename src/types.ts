import { LucideIcon } from "lucide-react";

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  deposit: number;
  images: string[];
  stock: number;
  status: 'available' | 'maintenance' | 'out_of_stock';
  specifications: Record<string, string>;
  averageRating: number;
  reviewCount: number;
}

export interface Booking {
  id: string;
  userId: string;
  productId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'active' | 'returned' | 'cancelled';
  paymentId: string;
  createdAt: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  createdAt: string;
}
