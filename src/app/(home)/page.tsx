import BannerCarousel from '@/components/banner-carousel';
import CategoryGrid from '@/components/category-grid';
import ProductCarousel from '@/components/product-carousel';
import InstagramFeed from '@/components/instagram-feed';
import { BestSellers } from '@/components/best-sellers';
import { getBestSellers } from '@/lib/products';

export default function Home() {
  const bestSellers = getBestSellers();
  return (
    <main>
      <BannerCarousel />
      <CategoryGrid />
      <ProductCarousel title="New Arrivals" />
      <BestSellers products={bestSellers} />
      <InstagramFeed />
      
    </main>
  );
}