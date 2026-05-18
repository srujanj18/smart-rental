import { Laptop, Camera, Gamepad, Speaker, Projector, Drone, Monitor, Watch } from 'lucide-react';
import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  { id: 'laptops', name: 'Laptops', icon: 'Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800' },
  { id: 'cameras', name: 'Cameras', icon: 'Camera', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800' },
  { id: 'gaming', name: 'Gaming', icon: 'Gamepad', image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&q=80&w=800' },
  { id: 'audio', name: 'Audio', icon: 'Speaker', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800' },
  { id: 'projectors', name: 'Projectors', icon: 'Projector', image: 'https://images.unsplash.com/photo-1535016120720-40c646bebbbc?auto=format&fit=crop&q=80&w=800' },
  { id: 'drones', name: 'Drones', icon: 'Drone', image: 'https://images.unsplash.com/photo-1473960154863-0271dda35091?auto=format&fit=crop&q=80&w=800' },
  { id: 'monitors', name: 'Monitors', icon: 'Monitor', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800' },
  { id: 'accessories', name: 'Accessories', icon: 'Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro M3 Max',
    description: 'The most powerful MacBook ever for pros on the go.',
    categoryId: 'laptops',
    pricePerDay: 45,
    deposit: 500,
    images: ['https://images.unsplash.com/photo-1517336714467-dad2d2a3ea40?auto=format&fit=crop&q=80&w=800'],
    stock: 5,
    status: 'available',
    specifications: { CPU: 'M3 Max', RAM: '64GB', Storage: '1TB SSD' },
    averageRating: 4.9,
    reviewCount: 24
  },
  {
    id: '2',
    name: 'Sony A7 IV',
    description: 'High-speed professional camera for stills and video.',
    categoryId: 'cameras',
    pricePerDay: 35,
    deposit: 400,
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800'],
    stock: 3,
    status: 'available',
    specifications: { Resolution: '33MP', Video: '4K 60p', Sensor: 'Full Frame' },
    averageRating: 4.8,
    reviewCount: 18
  },
  {
    id: '3',
    name: 'PlayStation 5 Console',
    description: 'Experience lightning-fast loading and deeper immersion.',
    categoryId: 'gaming',
    pricePerDay: 20,
    deposit: 200,
    images: ['https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800'],
    stock: 8,
    status: 'available',
    specifications: { Controllers: '2x DualSense', GamesIncluded: '3 Digital Titles' },
    averageRating: 4.7,
    reviewCount: 42
  },
  {
    id: '4',
    name: 'DJI Mavic 3 Pro',
    description: 'Triple-camera flagship drone for professional creators.',
    categoryId: 'drones',
    pricePerDay: 40,
    deposit: 600,
    images: ['https://images.unsplash.com/photo-1524143924403-1250f467cd60?auto=format&fit=crop&q=80&w=800'],
    stock: 2,
    status: 'available',
    specifications: { Camera: 'Hasselblad 4/3 CMOS', FlightTime: '43 mins', Range: '15km' },
    averageRating: 5.0,
    reviewCount: 12
  }
];
