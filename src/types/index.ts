export interface Product {
  id: string;
  name: string;
  description: string;
  highlights?: string[];
  descriptionSource?: string;
  price: number;
  oldPrice: number;
  discount: number;
  image: string;
  images?: string[];
  category: string;
  rating: number;
  videoUrl?: string;
  isCombo?: boolean;
  comboProducts?: string[]; // Array of product IDs
  baseCost?: number; // Added for profit margin calculation
  costPrice?: number;
  stockUrl?: string; // Added for stock scraper
  inStock?: boolean;
  stockQuantity?: number;
  sizes?: string[]; // Added for size selection
  variantLabel?: string;
  variantOptions?: string[];
  sizeGuideUrl?: string;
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
  paymentMethod: "cod" | "bkash" | "nagad";
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  timestamp: number;
  userEmail?: string;
  userId?: string;
}
