import { ref, get, child } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { Product } from "@/types";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Premium Mens Black Jacket - Winter Special",
    description: "High-quality water-resistant black jacket perfect for winter comfort and style.",
    price: 850,
    oldPrice: 1400,
    discount: 550,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    category: "Jacket"
  },
  {
    id: "2",
    name: "Mens Premium Navy Blue Jacket",
    description: "Stay warm with this stylish navy blue jacket. Features premium stitching and soft lining.",
    price: 850,
    oldPrice: 1400,
    discount: 550,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecaf60ea?w=800&q=80",
    category: "Jacket"
  },
  {
    id: "3",
    name: "Cotton Premium Panjabi - Ash",
    description: "Elegant ash color panjabi made from 100% premium cotton for all-day comfort.",
    price: 1250,
    oldPrice: 2000,
    discount: 750,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1597019558926-3eef445fdfba?w=800&q=80",
    category: "Panjabi"
  },
  {
    id: "4",
    name: "Mens Chino Trouser - Navy Blue",
    description: "Versatile navy blue chino trouser. Perfect for both formal and casual wear.",
    price: 900,
    oldPrice: 1500,
    discount: 300,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
    category: "Trouser"
  },
  {
    id: "5",
    name: "Combo: 2pcs Premium Trouser Bundle",
    description: "Best deal on premium chinos. Get two versatile colors at a special discount.",
    price: 1750,
    oldPrice: 3000,
    discount: 1250,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1624371414361-e6e9efc98520?w=800&q=80",
    category: "Bundle Offer"
  },
  {
    id: "6",
    name: "Buy 1 Get 1: Premium Black Jacket",
    description: "Limited time offer. Buy one premium black jacket and get another free!",
    price: 1400,
    oldPrice: 2800,
    discount: 1400,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    category: "Buy-One-Get-One"
  }
];

// Placeholder for Stock Scraper Logic
export async function checkStockStatus(externalUrl: string): Promise<{ inStock: boolean; quantity?: number }> {
  console.log(`Checking stock for URL: ${externalUrl}`);
  // In a real implementation, this would call a server-side API or a cloud function 
  // that uses a library like Puppeteer or Cheerio to scrape the page.
  
  // Simulation: 90% chance of being in stock
  const isAvailable = Math.random() > 0.1;
  return { 
    inStock: isAvailable,
    quantity: isAvailable ? Math.floor(Math.random() * 10) + 1 : 0
  };
}

export async function getProducts(): Promise<Product[]> {
  try {
    const dbRef = ref(rtdb);
    const snapshot = await get(child(dbRef, 'products'));
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      const products: Product[] = Object.keys(data).map(key => ({
        id: key,
        ...data[key],
        images: Array.isArray(data[key]?.images)
          ? data[key].images
          : data[key]?.image
            ? [data[key].image]
            : []
      }));
      return products;
    }

    return MOCK_PRODUCTS;
  } catch (error) {
    console.error("RTDB Fetch Error:", error);
    return MOCK_PRODUCTS;
  }
}

export async function getProduct(id: string): Promise<Product | null> {
  try {
    const dbRef = ref(rtdb);
    const snapshot = await get(child(dbRef, `products/${id}`));
    
    if (snapshot.exists()) {
      const val = snapshot.val();
      return {
        id: snapshot.key,
        ...val,
        images: Array.isArray(val?.images)
          ? val.images
          : val?.image
            ? [val.image]
            : []
      } as Product;
    }

    // Fallback to mock data search
    return MOCK_PRODUCTS.find(p => p.id === id) || null;
  } catch (error) {
    console.error("RTDB Single Fetch Error:", error);
    return MOCK_PRODUCTS.find(p => p.id === id) || null;
  }
}
