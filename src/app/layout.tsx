import type { Metadata } from 'next';
import { Inter, Roboto  } from 'next/font/google';
import '../styles/globals.css';
import {Navbar} from '@/components/navbar';
import Footer from '@/components/footer';
import { CartProvider } from '@/context/cart-context';
import {TopBar} from '@/components/top-bar';
import {MovingNotice} from '@/components/moving-notice';
import {FloatingActions} from '@/components/floating-actions';
import { WishlistProvider } from '@/context/wishlist-context';
import { CurrencyProvider } from '@/context/currency-context'; // Add this import

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const roboto = Roboto({ 
  subsets: ['latin'], 
  weight: ['400', '700'],
  variable: '--font-Roboto',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: 'Khaak Rang - Premium Clothing Brand',
  description: 'Discover elegant, handcrafted clothing from Khaak Rang',
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable}`}>
      <body className="min-h-screen flex flex-col">
         <CurrencyProvider> {/* Wrap with CurrencyProvider */}
        <CartProvider>
          <WishlistProvider>
          <TopBar />
          <header className=" top-0 z-50">
            <MovingNotice />
            <Navbar />
          </header>
          
          <main className="flex-grow">
            {children}
          </main>
          
          <Footer />
          <FloatingActions /></WishlistProvider>
        </CartProvider>
         </CurrencyProvider>
      </body>
    </html>
  );
}