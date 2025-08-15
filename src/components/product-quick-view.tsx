// components/product-quick-view.tsx
'use client';

import { X, Heart, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '@/types';
import Image from 'next/image';
import { useState } from 'react';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '../context/wishlist-context';
import Link from 'next/link';
import { useCurrency } from '@/context/currency-context';
import { formatPrice } from '@/lib/products';

interface ProductQuickViewProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductQuickView({ product, isOpen, onClose }: ProductQuickViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist();
  const { currency } = useCurrency();

  if (!isOpen) return null;

  // Calculate discounted price (10% off if price > 8000, 11% off if > 9000)
  const getDiscountedPrice = (price: number) => {
    if (price > 9000) return Math.floor(price * 0.89); // 11% off
    if (price > 8000) return Math.floor(price * 0.9);  // 10% off
    return price; // No discount
  };

  const discountedPrice = getDiscountedPrice(product.price);
  const showDiscount = product.price > 8000;
  const displayPrice = showDiscount ? discountedPrice : product.price;

  const handleNextImage = () => {
    setCurrentImageIndex(prev => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      alert('Please select a size');
      return;
    }
    
    addToCart({
      ...product,
      quantity,
      selectedSize: selectedSize || undefined,
      selectedColor: selectedColor || undefined
    });
    onClose();
  };

  const handleWishlistClick = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const whatsappMessage = `I'm interested in purchasing: ${product.name} (Size: ${selectedSize || 'Not selected'}) - ${formatPrice(displayPrice, currency)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button 
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white hover:bg-gray-100 transition-colors"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Product Images Section */}
            <div className="relative">
              <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {product.images.length > 1 && (
                <>
                  <button 
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                    onClick={handlePrevImage}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button 
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                    onClick={handleNextImage}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Product Info Section */}
            <div>
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
                <button 
                  onClick={handleWishlistClick}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <Heart 
                    className="h-5 w-5" 
                    fill={isInWishlist(product.id) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
              
              <p className="text-gray-600 mb-4">{product.description}</p>

              {/* Price Display */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-primary text-xl font-bold">
                  {formatPrice(displayPrice, currency)}
                </span>
                {showDiscount && (
                  <span className="text-gray-400 line-through">
                    {formatPrice(product.price, currency)}
                  </span>
                )}
              </div>

              {/* Size Selection */}
              {product.sizes?.length ? (
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Size</h3>
                  <div className="flex gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        className={`w-12 h-12 flex items-center justify-center border rounded-md ${
                          selectedSize === size
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        onClick={() => handleSizeSelect(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Color Selection */}
              {product.colors?.length ? (
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Color</h3>
                  <div className="flex gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        className={`h-8 w-8 rounded-full border-2 transition-all ${
                          selectedColor === color
                            ? 'ring-2 ring-offset-2 ring-primary'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleColorSelect(color)}
                        aria-label={`Color ${color}`}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Quantity Selector */}
              <div className="mb-6">
                <h3 className="font-medium mb-2">Quantity</h3>
                <div className="flex items-center gap-4">
                  <button 
                    className="p-2 rounded-full border hover:bg-gray-100"
                    onClick={decreaseQuantity}
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button 
                    className="p-2 rounded-full border hover:bg-gray-100"
                    onClick={increaseQuantity}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button className="w-full" onClick={handleAddToCart}>
                  Add to cart
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/checkout" onClick={handleAddToCart}>
                    Buy it now
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="w-full gap-2">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.172.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-6.29-3.03c.545 1.37 1.482 2.463 1.87 2.63.388.167.61.138.744-.042.133-.18.574-.68.764-.933.19-.253.38-.21.646-.126.267.084 1.7.8 1.992.948.292.148.486.223.557.335.07.112.07.645-.318 1.34-.388.693-1.136 1.493-1.553 1.6-.417.105-.72.15-1.036-.106-.316-.256-1.2-.88-2.294-1.793-.888-.74-1.485-1.653-1.66-1.933-.174-.28-.018-.431.13-.568.134-.133.298-.347.446-.52.149-.173.231-.298.347-.644.115-.347.057-.26-.198-.58-.256-.32-1.1-1.076-1.27-1.47-.17-.395-.018-.608.128-.8.134-.166.298-.347.446-.52.15-.172.297-.298.446-.298.149 0 .298-.025.446.025.149.05.87.405 1.27 1.1" />
                    </svg>
                    ORDER ON WHATSAPP
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}