'use client';
import { Star } from 'lucide-react';

export function MovingNotice() {
  return (
    <div className="relative bg-primary text-white py-2 overflow-hidden whitespace-nowrap group">
      <div className="flex w-max animate-scroll group-hover:[animation-play-state:paused]">
        <div className="flex whitespace-nowrap">{renderNotices()}</div>
        <div className="flex whitespace-nowrap">{renderNotices()}</div>
      </div>
    </div>
  );
}

function renderNotices() {
  return (
    <>
      <Star className="inline-block mx-2 text-white w-4 h-4" />
      <span className="mx-4 font-bold">Free shipping on all orders over Rs. 5000</span>
      <Star className="inline-block mx-2 text-white w-4 h-4" />
      <span className="mx-4 font-bold">Delivery within 3-5 business days</span>
      <Star className="inline-block mx-2 text-white w-4 h-4" />
      <span className="mx-4 font-bold">Subscribe and get 10% off your first purchase</span>
      <Star className="inline-block mx-2 text-white w-4 h-4" />
      <span className="mx-4 font-bold">Great-Free return product within 10 days</span>
    </>
  );
}
