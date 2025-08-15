import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Our Story | Khaak Rang',
  description: 'Discover the story behind Khaak Rang and our commitment to sustainable fashion',
};

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Our Story</h1>
        
        <div className="relative aspect-video rounded-lg overflow-hidden mb-8">
          <Image
            src="/images/about-hero.jpg"
            alt="Khaak Rang team"
            fill
            className="object-cover"
          />
        </div>

        <div className="prose prose-lg">
          <p className="lead">
            Founded in 2023, Khaak Rang was born from a passion for sustainable luxury and timeless design.
          </p>

          <h2>The Vision</h2>
          <p>
            Our founder, Ayesha Khan, envisioned a brand that would bridge the gap between traditional craftsmanship 
            and contemporary design. Each Khaak Rang piece tells a story of heritage, quality, and mindful creation.
          </p>

          <h2>Our Materials</h2>
          <p>
            We source only the finest natural fabrics - organic cotton, linen, silk, and wool - dyed with eco-friendly 
            pigments. Every material is carefully selected for its low environmental impact and luxurious feel.
          </p>

          <h2>The Craft</h2>
          <p>
            Each garment is handcrafted by skilled artisans in our Lahore atelier. We maintain small batch production 
            to ensure quality and reduce waste. Our techniques combine traditional handwork with modern tailoring.
          </p>
        </div>
      </div>
    </div>
  );
}