// components/filters-sidebar.tsx
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CATEGORIES } from '@/lib/constants';
import { useEffect, useState } from 'react';

interface FiltersSidebarProps {
  onApplyFilters: (filters: {
    categories: string[];
    minPrice: number | null;
    maxPrice: number | null;
    colors: string[];
  }) => void;
  initialFilters?: {
    categories: string[];
    priceRange: [number | null, number | null];
    colors: string[];
  };
}

export default function FiltersSidebar({ 
  onApplyFilters,
  initialFilters = {
    categories: [],
    priceRange: [null, null],
    colors: []
  }
}: FiltersSidebarProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialFilters.categories);
  const [priceRange, setPriceRange] = useState<[number | null, number | null]>(initialFilters.priceRange);
  const [selectedColors, setSelectedColors] = useState<string[]>(initialFilters.colors);

  // Sync state when initialFilters change
  useEffect(() => {
    setSelectedCategories(initialFilters.categories);
    setPriceRange(initialFilters.priceRange);
    setSelectedColors(initialFilters.colors);
  }, [initialFilters]);

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev =>
      prev.includes(slug)
        ? prev.filter(c => c !== slug)
        : [...prev, slug]
    );
  };

  const handlePriceChange = (index: 0 | 1, value: string) => {
    const numValue = value ? parseInt(value) : null;
    setPriceRange(prev => {
      const newRange = [...prev] as [number | null, number | null];
      newRange[index] = numValue;
      return newRange;
    });
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setPriceRange([null, null]);
    setSelectedColors([]);
  };

  const applyFilters = () => {
    onApplyFilters({
      categories: selectedCategories,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      colors: selectedColors
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Filters</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-sm"
          onClick={resetFilters}
        >
          Reset
        </Button>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-3">Categories</h4>
        <div className="space-y-2">
          {CATEGORIES.map(category => (
            <div key={category.slug} className="flex items-center gap-2">
              <input
                type="checkbox"
                id={`cat-${category.slug}`}
                checked={selectedCategories.includes(category.slug)}
                onChange={() => toggleCategory(category.slug)}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor={`cat-${category.slug}`} className="text-sm">
                {category.name}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-3">Price</h4>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Input
              placeholder="Min"
              type="number"
              className="w-full"
              value={priceRange[0] ?? ''}
              onChange={(e) => handlePriceChange(0, e.target.value)}
            />
            <span className="text-gray-500">to</span>
            <Input
              placeholder="Max"
              type="number"
              className="w-full"
              value={priceRange[1] ?? ''}
              onChange={(e) => handlePriceChange(1, e.target.value)}
            />
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium mb-3">Color</h4>
        <div className="flex flex-wrap gap-2">
          {['#9C7C5B', '#D4BFA8', '#5A4A3A', '#333333', '#FFFFFF'].map(color => (
            <button
              key={color}
              className={`h-6 w-6 rounded-full border ${selectedColors.includes(color) ? 'ring-2 ring-primary' : ''}`}
              style={{ backgroundColor: color }}
              aria-label={color}
              onClick={() => toggleColor(color)}
            />
          ))}
        </div>
      </div>

      <Button 
        className="w-full" 
        onClick={applyFilters}
      >
        Apply Filters
      </Button>
    </div>
  );
}