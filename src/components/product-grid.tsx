// components/product-grid.tsx
import { ProductCard } from '@/components/product-card';
import { Product } from '@/lib/products';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean; // Add this line
  emptyMessage?: string; // Add this if you want to keep this functionality
}

export default function ProductGrid({ 
  products, 
  isLoading = false, // Add default value
  emptyMessage 
}: ProductGridProps) {
  if (isLoading) {
    return <div>Loading products...</div>; // Simple loading state
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">
          {emptyMessage || 'No products found'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}