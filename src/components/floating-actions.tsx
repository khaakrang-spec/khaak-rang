'use client';
import { ArrowUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);
  
  const whatsappNumber = '03260344159'; // Replace with your actual WhatsApp number
  const whatsappMessage = 'Hello, I have a question about...'; // Optional pre-filled message

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      // Show/hide scroll-to-top button based on scroll position
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed right-6 bottom-6 z-50 space-y-3 transition-all duration-300 ease-in-out`}>
      {/* WhatsApp Button - Always Visible */}
      <Button
        asChild
        size="icon"
        className="rounded-full shadow-lg h-12 w-12 bg-green-500 hover:bg-green-600 text-white"
      >
        <a 
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp"
        >
          <FaWhatsapp className="h-5 w-5" />
        </a>
      </Button>

      {/* Scroll to Top Button - Only shows when scrolled down */}
      {isVisible && (
        <Button
          variant="outline"
          size="icon"
          className="rounded-full shadow-lg h-12 w-12 bg-white/90 backdrop-blur-sm transition-all animate-in fade-in-50"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
}