import { IconType } from 'react-icons';
import { FaFacebookF, FaInstagram, FaYoutube, FaXTwitter, FaTiktok } from 'react-icons/fa6'


// Type Definitions
export interface NavItem {
  label: string;
  href: string;
  subItems?: SubItem[];
}

export interface SubItem {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface Category {
  name: string;
  slug: string;
  image: string;
}

// Constants with Type Annotations
export const NAV_LINKS: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'Our Collections',
    href: '/products',
    subItems: [
      { label: 'Our Collections', href: '/products' },
      { label: 'New Arrivals', href: '/products/new-arrivals' },
      { label: 'Best Sellers', href: '/products/best-sellers' },
    ],
  },
  
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

export const FOOTER_LINKS: FooterSection[] = [
  {
    title: 'Our Collections',
    links: [
      { label: 'Our Collections', href: '/products' },
      { label: 'New Arrivals', href: '/products/new-arrivals' },
      { label: 'Best Sellers', href: '/products/best-sellers' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Shipping & Returns', href: '/shipping-returns' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Sustainability', href: '/sustainability' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/YourPage', icon: FaInstagram },
  { label: 'Facebook', href: 'https://facebook.com/YourPage', icon: FaFacebookF },
  { label: 'YouTube', href: 'https://youtube.com/YourChannel', icon: FaYoutube },
  { label: 'X (Twitter)', href: 'https://twitter.com/YourHandle', icon: FaXTwitter },
  { label: 'TikTok', href: 'https://tiktok.com/Yourchannel', icon: FaTiktok },
];

export const CATEGORIES: Category[] = [
  { name: 'Luxury Pret', slug: 'luxury-pret', image: 'dress-3'},
  { name: 'Formal Wear', slug: 'formal-wear', image: 'Mahnoor-1' },
  { name: 'Casual', slug: 'casual', image: 'Ishaal-6' },
  { name: 'New Arrivals', slug: 'new-arrivals', image: 'Khaas-1'},
];

// Add these to your existing constants.ts
export interface FilterState {
  categories: string[];
  priceRange: [number | null, number | null];
  colors: string[];
}

export const DEFAULT_FILTERS: FilterState = {
  categories: [],
  priceRange: [null, null],
  colors: []
};