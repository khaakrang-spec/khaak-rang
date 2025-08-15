// components/best-sellers.tsx
'use client';

import { Product } from '@/lib/products';
import { ProductCard } from './product-card';


interface BestSellersProps {
  products: Product[];
}

export function BestSellers({ products }: BestSellersProps) {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Best Selling</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Exceptional Design - Where Style Meets Performance & Customer Delight.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}