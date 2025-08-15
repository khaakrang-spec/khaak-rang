'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/constants';

export default function CategoryGrid() {
  return (
    <section className="container px-4 md:px-8 py-16">
      <h2 className="text-2xl font-bold mb-8 text-center">Our Collections</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((category, index) => (
          <motion.div
            key={category.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link 
              href={`/products?category=${category.name}`} 
              className="group block"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={`/images/banners/${category.image}.jpg`}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-lg font-medium">{category.name}</h3>
                <p className="text-sm text-gray-600 mt-1 group-hover:text-primary transition-colors">
                  View Collection
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}