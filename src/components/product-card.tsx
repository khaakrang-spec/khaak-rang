'use client';

import ImageGallery from '@/components/image-gallery';
import { Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '@/types';
import { useState } from 'react';
import { ProductQuickView } from './product-quick-view';
import { WishlistButton } from './wishlist-button';
import { useCurrency } from '@/context/currency-context';
import { formatPrice } from '@/lib/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { currency } = useCurrency(); // Add this line
  const [showQuickView, setShowQuickView] = useState(false);

  return (
    <>
      <div className="group relative">
        {/* Wishlist Button */}
        <div className="absolute top-3 right-3 z-10">
          <WishlistButton product={product} size="sm" />
        </div>

        {/* Quick View Button */}
        <button 
          className="absolute top-14 right-3 z-10 p-2 rounded-full bg-white/30 hover:bg-white transition-colors"
          onClick={() => setShowQuickView(true)}
        >
          <Eye className="h-4 w-4" />
        </button>

        {/* Sale Badge */}
        {product.price > 8000 && (
          <div className="absolute top-3 left-3 z-10 bg-primary text-white px-2 py-1 rounded text-xs font-medium ">
            SAVE {product.price > 9000 ? '11%' : '10%'}
          </div>
        )}

        {/* Image Gallery */}
        <div className="bg-gray-100 rounded-lg">
          <ImageGallery 
            images={product.images} 
            showControlsOnHover={true}
            
          />
        </div>

        {/* Product Info */}
        <div className="mt-3 text-center">
          <h3 className="font-medium">{product.name}</h3>
          <div className="flex justify-center gap-2 mt-1">
            <span className="text-primary font-medium">
              {formatPrice(Math.floor(product.price * 0.9), currency)} {/* Add currency param */}
            </span>
            <span className="text-gray-400 line-through">
              {formatPrice(product.price, currency)} {/* Add currency param */}
            </span>
          </div>
          <Button 
            variant="outline" 
            className="mt-3 w-full" 
            onClick={() => setShowQuickView(true)}
          >
            Choose options
          </Button>
        </div>
      </div>

      {/* Quick View Modal */}
      <ProductQuickView 
        product={product} 
        isOpen={showQuickView} 
        onClose={() => setShowQuickView(false)} 
      />
    </>
  );
}