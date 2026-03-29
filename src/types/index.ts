import { Timestamp } from "firebase/firestore";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice: number;
  discount: number;
  image: string;
  category: string;
  rating: number;
  videoUrl?: string;
  isCombo?: boolean;
  comboProducts?: string[]; // Array of product IDs
  baseCost?: number; // Added for profit margin calculation
  stockUrl?: string; // Added for stock scraper
  sizes?: string[]; // Added for size selection
}

export interface Order {
  id?: string;
  customerName: string;
  phone: string;
  address: string;
  productDetails: {
    productId: string;
    productName: string;
    price: number;
    variant?: string; // Added for size/variant
  };
  items?: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    variant?: string; // Added for size/variant
  }[];
  totalPrice: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  timestamp: any; // Using any for compatibility with both Firestore and RTDB server timestamps
  userEmail?: string;
  userId?: string;
}
