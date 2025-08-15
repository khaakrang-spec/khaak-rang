export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  sizes: string[];
  colors: string[];
  sku: string;
  featured?: boolean;
  bestSeller?: boolean;
}

 export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Embroidered Linen Dress',
    price: 12900,
    description: 'Hand-embroidered linen dress with delicate floral patterns. Perfect for summer gatherings.',
    category: 'Luxury Pret',
    images: [
      '/images/products/luxury-pret/Embroidered Linen Dress/dress-1.jpg',
      '/images/products/luxury-pret/Embroidered Linen Dress/dress-2.jpg',
      '/images/products/luxury-pret/Embroidered Linen Dress/dress-3.jpg',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#D4BFA8', '#5A4A3A', '#333333'],
    sku: 'KRD001',
    bestSeller: true
    
  },
  {
    id: '2',
    name: 'Florals & Finesse',
    price: 8500,
    description: 'Flowing silk chiffon blouse with delicate pintucks and pearl buttons.',
    category: 'Luxury Pret',
    images: [
      '/images/products/luxury-pret/Florals-Finesse/Florin-1.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-2.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-3.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-4.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-5.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-6.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-7.jpg',
      '/images/products/luxury-pret/Florals-Finesse/Florin-8.jpg',
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['#F5F5F5', '#E8D5C0'],
    sku: 'KRD002',
    featured: true,
  },
  {
    id: '3',
    name: 'Mahnoor 2-Piece Printed Lawn',
    price: 11000,
    description: 'High-waisted wool trousers with perfect drape and structured silhouette.',
    category: 'Formal Wear',
    images: [
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-1.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-2.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-3.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-4.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-5.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-6.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-7.jpg',
      '/images/products/Formal-Wear/Mahnoor 2-Piece Printed Lawn/Mahnoor-8.jpg',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#333333', '#1A1A1A'],
    sku: 'KRD003',
    featured: true,
  },

    {
    id: '4',
    name: 'Ishaal-2-Piece-Embroidered-Lawn with Plain Trouser',
    price: 11000,
    description: 'High-waisted wool trousers with perfect drape and structured silhouette.',
    category: 'Casual',
    images: [
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-1.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-2.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-3.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-4.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-5.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-6.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-7.jpg',
      '/images/products/casual/Ishaal-2-Piece-Embroidered-Lawn/Ishaal-8.jpg',
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#333333', '#1A1A1A'],
    sku: 'KRD004',
    featured: true,
  },

  {
    id: '5',
    name: 'Khaas Light Blue Lawn with Blue Embroidered Shirt and Trouser',
    price: 14500,
    description: 'Ultra-soft cashmere wrap in earthy tones with hand-rolled edges.',
    category: 'New Arrivals',
    images: [
      '/images/products/New Arrivals/Khaas Light Blue Lawn/Khaas-1.jpg',
      '/images/products/New Arrivals/Khaas Light Blue Lawn/Khaas-2.jpg',
      '/images/products/New Arrivals/Khaas Light Blue Lawn/Khaas-3.jpg',
      '/images/products/New Arrivals/Khaas Light Blue Lawn/Khaas-4.jpg',
      '/images/products/New Arrivals/Khaas Light Blue Lawn/Khaas-5.jpg',
    ],
   sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#333333', '#1A1A1A'],
    sku: 'KRD005',
    featured: true,
  },

   {
    id: '6',
    name: 'Kehkashaan 2-Piece Embroidered Lawn with Embroidered Trouser Hem',
    price: 14500,
    description: 'Ultra-soft cashmere wrap in earthy tones with hand-rolled edges.',
    category: 'Formal Wear',
    images: [
      '/images/products/Formal-Wear/Kehkashaan 2-Piece Embroidered Lawn/Kehkashaan-1.jpg',
      '/images/products/Formal-Wear/Kehkashaan 2-Piece Embroidered Lawn/Kehkashaan-2.jpg',
      '/images/products/Formal-Wear/Kehkashaan 2-Piece Embroidered Lawn/Kehkashaan-3.jpg',
      '/images/products/Formal-Wear/Kehkashaan 2-Piece Embroidered Lawn/Kehkashaan-4.jpg',
      '/images/products/Formal-Wear/Kehkashaan 2-Piece Embroidered Lawn/Kehkashaan-5.jpg',
      '/images/products/Formal-Wear/Kehkashaan 2-Piece Embroidered Lawn/Kehkashaan-6.jpg',
    ],
   sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#333333', '#1A1A1A'],
    sku: 'KRD006',
    
  
  },


  
  // Add more best sellers following the same pattern
];
// Utility functions (all remain unchanged except formatPrice)
export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find(product => product.id === id);
}

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter(product => product.featured);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter(product => 
    product.category.toLowerCase() === categorySlug.toLowerCase()
  );
}

export function getCategories(): string[] {
  return [...new Set(PRODUCTS.map(product => product.category))];
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const currentProduct = getProduct(productId);
  if (!currentProduct) return [];
  
  return PRODUCTS
    .filter(product => 
      product.id !== productId && 
      product.category === currentProduct.category
    )
    .slice(0, limit);
}

// Updated price formatting with currency conversion
export function formatPrice(price: number, currency: string = 'PKR'): string {
  // Define conversion rates with type safety
  const conversionRates: Record<string, number> = {
    PKR: 1,        // 1 PKR = 1 PKR
    USD: 0.0036,   // 1 PKR = 0.0036 USD
    GBP: 0.0028    // 1 PKR = 0.0028 GBP
  };

   const rate = conversionRates[currency] ?? conversionRates.PKR;
  const convertedPrice = price * rate;
  switch(currency) {
    case 'PKR':
      return `Rs. ${Math.round(convertedPrice).toLocaleString('en-IN')}`;
    case 'USD':
      return `$${convertedPrice.toLocaleString('en-US', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
      })}`;
    case 'GBP':
      return `£${convertedPrice.toLocaleString('en-GB', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`;
    default:
      return `Rs. ${price.toLocaleString('en-IN')}`;
  }
}

export function hasMultipleColors(product: Product): boolean {
  return product.colors ? product.colors.length > 1 : false;
}

export function hasSizes(product: Product): boolean {
  return product.sizes ? product.sizes.length > 0 : false;
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter(product => product.bestSeller);
}