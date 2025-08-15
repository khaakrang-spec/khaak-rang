// components/product-carousel.tsx
'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/product-card';
import { PRODUCTS } from '../lib/products';
import { useState } from 'react';

interface ProductCarouselProps {
  title: string;
  products?: typeof PRODUCTS;
}

export default function ProductCarousel({ 
  title, 
  products = PRODUCTS.filter(p => p.featured) 
}: ProductCarouselProps) {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('product-carousel');
    if (!container) return;
    
    const scrollAmount = direction === 'right' ? 300 : -300;
    container.scrollTo({
      left: container.scrollLeft + scrollAmount,
      behavior: 'smooth'
    });
    setScrollPosition(container.scrollLeft + scrollAmount);
  };

  return (
    <section className="container px-4 md:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => scroll('left')}
            disabled={scrollPosition <= 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => scroll('right')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="relative">
        <div
          id="product-carousel"
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex-none w-[280px]"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}