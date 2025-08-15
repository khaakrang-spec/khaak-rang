'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const banners = [
  {
    id: 1,
    title: "Summer Collection 2025",
    description: "Discover our handcrafted pieces made with sustainable materials",
    image: "/images/banners/summer-collection.jpg",
    cta: "Shop Now",
    link: "/products?category=New Arrivals" // Updated link
  },
  {
    id: 2,
    title: "Luxury Pret",
    description: "Elegant designs for the modern woman",
    image: "/images/banners/luxury-pret.jpg",
    cta: "Explore",
    link: "/products?category=Luxury Pret" // Updated link
  },
  {
    id: 3,
    title: "Special Discount",
    description: "Get 20% off on your first order",
    image: "/images/banners/special-discount.jpg",
    cta: "Get Offer",
    link: "/offers" // Kept as is since it's a different route
  }
];

export default function BannerCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left'|'right'>('right');

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 'right' : 'left');
    setCurrentIndex(index);
  };

  return (
    <div className="relative h-[80vh] max-h-[800px] w-full overflow-hidden z-0 mt-[var(--header-height)]">
      {/* Navigation Arrows */}
      <Button 
        variant="ghost" 
        size="icon"
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full hover:bg-white/30 h-10 w-10"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </Button>
      
      <Button 
        variant="ghost" 
        size="icon"
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full hover:bg-white/30 h-10 w-10"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </Button>

      {/* Slides */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={banners[currentIndex].id}
          custom={direction}
          initial={{ opacity: 1, x: direction === 'right' ? '100%' : '-100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction === 'right' ? '-100%' : '100%' }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            src={banners[currentIndex].image}
            alt={banners[currentIndex].title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          
          {/* Content Overlay */}
          <div className="relative h-full flex items-center">
            <div className="container px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="max-w-lg text-white"
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {banners[currentIndex].title}
                </h1>
                <p className="text-lg mb-8">
                  {banners[currentIndex].description}
                </p>
                <Button size="lg" className="group bg-white text-black hover:translate-x-1 hover:text-white" asChild>
                  <Link href={banners[currentIndex].link}>
                    {banners[currentIndex].cta}
                    <span className="ml-2 transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicators */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 w-8 rounded-full transition-all ${index === currentIndex ? 'bg-white w-12' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}