'use client';
import { useState } from 'react';
import ProductGrid from '@/components/product-grid';
import { getAllProducts, getCategories } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: { category?: string };
}) {
  const allProducts = getAllProducts();
  const categories = getCategories();
  
  const initialCategory = searchParams?.category || '';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [sortOption, setSortOption] = useState<'default' | 'price-low-high' | 'price-high-low'>('default');

  const filteredProducts = allProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOption === 'price-low-high') return a.price - b.price;
      if (sortOption === 'price-high-low') return b.price - a.price;
      return 0;
    });

  return (
    <div className="container px-4 md:px-8 py-16">
      {/* Category Clear Button BEFORE Heading */}
      {selectedCategory && (
        <div className="flex items-center gap-4 mb-4">
          
          <h1 className="text-3xl font-bold capitalize">{selectedCategory}</h1> <button 
            onClick={() => setSelectedCategory('')} 
            className="text-gray-500 hover:text-gray-700 flex items-center"
          >
            <X className="h-5 w-5 mr-1" />
            <span className="text-sm">Back to all</span>
          </button>
        </div>
      )}

      {/* Original Header when no category selected */}
      {!selectedCategory && (
        <h1 className="text-3xl font-bold mb-8">Our Collection</h1>
      )}

      {/* Original Search/Filters Row - Unchanged */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="w-full md:w-auto">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {allProducts.length} items
          </p>
        </div>

        <div className="w-full md:w-auto flex flex-col gap-4">
          {/* Search Bar - Original Position */}
          <div className="relative">
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full md:w-64"
            />
            <SlidersHorizontal className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>

          <div className="flex gap-2">
            {/* Category Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  {selectedCategory || 'All Categories'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="z-50 bg-white">
                <DropdownMenuItem onClick={() => setSelectedCategory('')}>
                  All Categories
                </DropdownMenuItem>
                {categories.map(category => (
                  <DropdownMenuItem 
                    key={category} 
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort Options */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <ArrowUpDown className="h-4 w-4" />
                  {sortOption === 'default' && 'Sort By'}
                  {sortOption === 'price-low-high' && 'Price: Low to High'}
                  {sortOption === 'price-high-low' && 'Price: High to Low'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="z-50 bg-white">
                <DropdownMenuItem onClick={() => setSortOption('default')}>
                  Default
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOption('price-low-high')}>
                  Price: Low to High
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortOption('price-high-low')}>
                  Price: High to Low
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {searchQuery && (
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="bg-gray-100 px-3 py-1 rounded-full text-sm flex items-center gap-2">
            Search: "{searchQuery}"
            <button 
              onClick={() => setSearchQuery('')} 
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium">No products found</h3>
          <p className="text-gray-500 mt-2">
            Try adjusting your search or filter criteria
          </p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('');
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}