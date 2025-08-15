// app/cart/page.tsx
'use client';

import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useCurrency } from '@/context/currency-context';
import { formatPrice } from '@/lib/products';

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, updateSize } = useCart();
  const { currency } = useCurrency();
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [howKnow, setHowKnow] = useState('');
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [instructions, setInstructions] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Calculate discount (10% if over 8000 in base currency)
  const discount = cartTotal > 8000 ? cartTotal * 0.1 : 0;
  const discountedTotal = cartTotal - discount;

  const applyDiscount = () => {
    if (discountCode === 'DISCOUNT10') {
      setDiscountApplied(true);
    }
  };

  const handleCheckout = () => {
    if (!agreeTerms) {
      alert('Please agree to the terms & conditions');
      return;
    }
    // Proceed with checkout logic
    console.log('Proceeding to checkout');
  };

  return (
    <div className="container py-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg mb-4">Your cart is empty</p>
          <Button asChild className="bg-black text-white hover:bg-gray-800">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Column - Products */}
          <div className="md:w-1/3">
            <h2 className="font-bold mb-4">PRODUCT</h2>
            
            {cart.map(item => (
              <div key={item.id} className="flex gap-4 py-4 border-t">
                <div className="relative h-24 w-20 flex-shrink-0">
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                  />
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow"
                  >
                    <X className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <div className="flex justify-between items-end mt-1">
                    <div>
                      <div className="flex gap-2">
                        <span className="text-gray-400 line-through">
                          {formatPrice(item.price, currency)}
                        </span>
                        <span className="text-primary font-medium">
                          {formatPrice(Math.floor(item.price * 0.9), currency)}
                        </span>
                      </div>
                      <div className="flex gap-1 mt-1">
                        {['S', 'M', 'L', 'XL'].map(size => (
                          <button
                            key={size}
                            className={`text-xs px-2 py-1 border rounded ${
                              item.selectedSize === size 
                                ? 'bg-black text-white border-black' 
                                : 'hover:bg-gray-100'
                            }`}
                            onClick={() => updateSize(item.id, size)}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        className="px-3 py-1 border rounded hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button 
                        className="px-3 py-1 border rounded hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Form Elements */}
          <div className="md:w-1/3 border-l pl-6">
            {/* Cart Discount */}
            <div className="mb-6">
              <h2 className="font-bold mb-2">Cart Discount</h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter discount code"
                  className="flex-1 p-2 border rounded text-sm"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                />
                <Button 
                  className="bg-black text-white hover:bg-gray-800"
                  onClick={applyDiscount}
                >
                  Apply
                </Button>
              </div>
              {discountApplied && (
                <p className="text-green-600 text-sm mt-2">10% discount applied!</p>
              )}
            </div>

            {/* How did you know about us? */}
            <div className="mb-6">
              <h2 className="font-bold mb-2">How did you know about us?</h2>
              <select 
                className="w-full p-2 border rounded text-sm"
                value={howKnow}
                onChange={(e) => setHowKnow(e.target.value)}
              >
                <option value="">Select an option</option>
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook</option>
                <option value="friend">Friend/Family</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Order special instructions - Dropdown */}
            <div className="mb-6">
              <div 
                className="flex justify-between items-center cursor-pointer border rounded p-2"
                onClick={() => setInstructionsOpen(!instructionsOpen)}
              >
                <h2 className="font-bold text-sm">Order special instructions</h2>
                <ChevronDown className={`h-4 w-4 transition-transform ${instructionsOpen ? 'rotate-180' : ''}`} />
              </div>
              {instructionsOpen && (
                <textarea 
                  className="w-full p-2 border rounded text-sm mt-2 min-h-[100px]"
                  placeholder="Any special requests or notes..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              )}
            </div>

            {/* Gift wrap */}
            <div className="mb-6">
              <h2 className="font-bold mb-2">Gift wrap</h2>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="gift-wrap" 
                  className="h-4 w-4" 
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                />
                <label htmlFor="gift-wrap" className="text-sm">
                  Add a gift box/wrap
                </label>
              </div>
            </div>

            {/* Order Summary */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold">Estimated total</h2>
                <span className="font-bold">{formatPrice(discountedTotal, currency)}</span>
              </div>

              <div className="flex items-start gap-2 mb-4">
                <input 
                  type="checkbox" 
                  id="terms" 
                  className="h-4 w-4 mt-1" 
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
                <label htmlFor="terms" className="text-sm">
                  I agree with the <a href="/terms" className="underline">terms & conditions</a>
                </label>
              </div>

              <p className="text-xs text-gray-500 mb-4">
                Taxes, discounts and shipping calculated at checkout.
              </p>

              <Button 
                className="w-full bg-black text-white hover:bg-gray-800 py-3"
                onClick={handleCheckout}
              >
                Check out - {formatPrice(discountedTotal, currency)}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}