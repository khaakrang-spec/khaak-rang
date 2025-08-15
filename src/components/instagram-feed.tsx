import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

const INSTAGRAM_IMAGES = [
  '/images/instagram/1.jpg',
  '/images/instagram/2.jpg',
  '/images/instagram/3.jpg',
  '/images/instagram/4.jpg',
  '/images/instagram/5.jpg',
  '/images/instagram/6.jpg',
];

export default function InstagramFeed() {
  return (
    <section className="py-16 bg-primary-light">
      <div className="container text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Instagram Shop</h2>
        <p className="text-gray-700 mb-4">Discover, express, and inspire — fashion that speaks your language.</p>
        <Button 
          variant="outline" 
          className="gap-2"
          asChild
        >
          <a 
            href="https://www.instagram.com/yourusername" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Instagram className="h-4 w-4" />
            Follow Along
          </a>
        </Button>
      </div>

      <div className="container px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_IMAGES.map((image, index) => (
            <div
              key={index}
              className="relative h-60 md:h-64 lg:h-72 overflow-hidden rounded-md group"
            >
              <Image
                src={image}
                alt={`Instagram post ${index + 1}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-6 w-6 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}