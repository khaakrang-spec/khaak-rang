// app/search/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { searchProducts } from '@/lib/products';
import ProductGrid from '@/components/product-grid';
import { Product } from '@/lib/products'; // Make sure to import Product type

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [isLoading, setIsLoading] = useState(true);
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      router.push('/');
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(() => {
      try {
        const searchResults = searchProducts(query);
        setResults(searchResults);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, router]);

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-bold mb-6">
        {isLoading ? 'Searching...' : 
         results.length > 0 ? `Search Results for "${query}" (${results.length})` : 
         `No results found for "${query}"`}
      </h1>
      
      <ProductGrid 
        products={results} 
        isLoading={isLoading} 
        emptyMessage={
          !isLoading && results.length === 0
            ? 'Try different search terms or browse our collections'
            : undefined
        }
      />
    </div>
  );
}