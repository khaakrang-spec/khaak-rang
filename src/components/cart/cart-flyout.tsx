'use client';
import { X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import CartItem from './cart-item';
import Link from 'next/link';

export default function CartFlyout() {
  const { 
    cart, 
    isCartOpen, 
    toggleCart,
    cartTotal,
    totalItems
  } = useCart();

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon"
        onClick={toggleCart}
        className="relative"
      >
        <ShoppingBag className="h-5 w-5" />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </Button>

      {/* Overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[1000]"
          onClick={toggleCart}
        />
      )}

      {/* Cart Panel */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[1001] shadow-xl transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-medium">Your Cart ({totalItems})</h2>
            <Button variant="ghost" size="icon" onClick={toggleCart}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">Your cart is empty</p>
                <Button onClick={toggleCart}>Continue Shopping</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <CartItem 
                    key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} 
                    item={item} 
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t p-4">
              <div className="flex justify-between font-medium mb-4">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <Button className="w-full" asChild>
                <Link href="/checkout" onClick={toggleCart}>
                  Proceed to Checkout
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}