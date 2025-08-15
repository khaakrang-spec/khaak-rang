// components/wishlist-button.tsx
'use client';

import { useWishlist } from '@/context/wishlist-context';
import { Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

interface WishlistButtonProps {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'outline';
  showBadge?: boolean;
}

export function WishlistButton({ 
  product, 
  size = 'md', 
  variant = 'ghost',
  showBadge = false
}: WishlistButtonProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  
  const isWishlisted = isInWishlist(product.id);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  };

  const iconSize = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  return (
    <Button 
      variant={variant}
      size="icon"
      className={cn(
        'relative bg-white/80 hover:bg-white',
        sizeClasses[size],
        isWishlisted ? 'text-red-500' : 'text-current'
      )}
      onClick={handleClick}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart 
        className={`${iconSize[size]}`} 
        fill={isWishlisted ? 'currentColor' : 'none'}
      />
      {showBadge && isWishlisted && (
        <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
          ✓
        </span>
      )}
    </Button>
  );
}