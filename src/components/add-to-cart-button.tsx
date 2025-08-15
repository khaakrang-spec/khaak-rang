'use client';

import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { Product } from '@/types';

interface AddToCartButtonProps {
  product: Product;
  size?: string;
  color?: string;
  className?: string;
}

export function AddToCartButton({ product, size, color, className }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart(product, 1, size, color);
  };

  return (
    <Button 
      onClick={handleAddToCart}
      className={`gap-2 ${className}`}
      size="lg"
    >
      <ShoppingBag className="h-5 w-5" />
      Add to Cart
    </Button>
  );
}