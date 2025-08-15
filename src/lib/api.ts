import { Product } from '@/types/product';

// In a real app, this would fetch from your API
const products: Product[] = [
  {
    id: '1',
    slug: 'khaas',
    name: 'Khaas',
    description: 'Premium quality product with exquisite craftsmanship...',
    details: 'Detailed information about materials, sizing, care instructions...',
    price: 1999,
    originalPrice: 2499,
    discount: 20,
    images: [
      '/images/product-1.jpg',
      '/images/product-2.jpg',
      '/images/product-3.jpg',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: '100% Cotton',
    care: 'Hand wash recommended',
    origin: 'Made in India',
    category: 'clothing',
    reviews: [
      {
        id: '1',
        author: 'Rahul Sharma',
        rating: 5,
        content: 'Excellent product quality and perfect fit!',
        date: '2023-10-15',
      },
    ],
  },
  // Add more products as needed
];

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slug);
}

export async function getRelatedProducts(category: string): Promise<Product[]> {
  return products
    .filter((product) => product.category === category)
    .slice(0, 4);
}