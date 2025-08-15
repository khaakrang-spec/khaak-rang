// types/index.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  sizes?: string[];
  colors?: string[];
  sku: string;
  featured?: boolean;
  bestSeller?: boolean;
  // Optional fields for future compatibility
  dateAdded?: Date;
  stock?: number;
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  // Index signature for backward compatibility
  [key: string]: any;
}

// Optional: Add these if you need them
export interface Category {
  name: string;
  slug: string;
  image?: string;
  description?: string;
}

export interface WishlistItem extends Product {
  dateAdded: Date;
}