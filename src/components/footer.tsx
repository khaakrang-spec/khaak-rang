// src/components/footer.tsx
'use client';

import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaApplePay, FaCcAmex } from 'react-icons/fa';
import { useCurrency } from '@/context/currency-context';
import ReactCountryFlag from 'react-country-flag';
import { toast } from 'sonner'; // or your preferred toast library
import { useState } from 'react';

type Country = {
  code: string;
  name: string;
  currency: string;
  currencySymbol: string;
};

export default function Footer() {
   const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      
      // Basic email validation
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast.error('Please enter a valid email address');
        return;
      }
  
      setIsLoading(true);
  
      try {
        // Replace with your actual API endpoint
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email }),
        });
  
        if (!response.ok) throw new Error('Subscription failed');
  
        toast.success('Thank you for subscribing!');
        setEmail('');
      } catch (error) {
        toast.error('Subscription failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

  const { currency, setCurrency } = useCurrency();

  const COUNTRIES: Country[] = [
    { code: 'PK', name: 'Pakistan', currency: 'PKR', currencySymbol: 'Rs' },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP', currencySymbol: '£' },
    { code: 'US', name: 'United States', currency: 'USD', currencySymbol: '$' }
  ];

  const currentCountry = COUNTRIES.find(c => c.currency === currency) || COUNTRIES[0];

  const handleCountryChange = (countryCode: string) => {
    const country = COUNTRIES.find(c => c.code === countryCode);
    if (country) {
      setCurrency(country.currency);
    }
  };

  return (
    <footer className="bg-gray-100 text-gray-800 py-12 mt-auto border-t">
      <div className="container px-4 md:px-8 mx-auto">
        {/* Newsletter and Social Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div className="flex-1 max-w-xl">
            <h3 className="text-lg font-medium mb-4">Subscribe to our newsletter</h3>
            <div className="flex flex-col  gap-4">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 justify-center items-center max-w-md">
          <Input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 w-full sm:w-auto"
            required
          />
          <Button 
            type="submit"
            className="group bg-black text-white hover:translate-x-1 hover:text-white "
            disabled={isLoading}
          >
            {isLoading ? 'Subscribing...' : 'Subscribe'}
          </Button>
        </form>
            </div>
          </div>

          <div className="flex gap-6">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.href}
                href={social.href}
                aria-label={social.label}
                className="h-4 w-4 text-gray-600 hover:text-primary transition duration-200"
                target="_blank"
                rel="noopener noreferrer"
           
              >
                <social.icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-gray-300">
          {/* Country Selector and Payment Methods */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
            <div className="w-full md:w-64">
              <Select value={currentCountry.code} onValueChange={handleCountryChange}>
                <SelectTrigger className="bg-white border-gray-500">
                  <div className="flex items-center gap-2">
                    <ReactCountryFlag 
                      countryCode={currentCountry.code} 
                      svg 
                      style={{ width: '1em', height: '1em' }}
                    />
                    <span>{currentCountry.name} | {currentCountry.currency} {currentCountry.currencySymbol}</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {COUNTRIES.map(country => (
                    <SelectItem key={country.code} value={country.code}>
                      <div className="flex items-center gap-2">
                        <ReactCountryFlag 
                          countryCode={country.code} 
                          svg 
                          style={{ width: '1em', height: '1em' }}
                        />
                        <span>{country.name} | {country.currency} {country.currencySymbol}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4 text-gray-600">
              <FaCcVisa className="h-6 w-6" />
              <FaCcMastercard className="h-6 w-6" />
              <FaCcPaypal className="h-6 w-6" />
              <FaApplePay className="h-6 w-6" />
              <FaCcAmex className="h-6 w-6" />
            </div>
          </div>

          {/* Copyright and Links */}
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-600">
            <span>© {new Date().getFullYear()}, Khaak Rang</span>
            <div className="hidden md:block">|</div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              <Link href="/privacy" className="hover:text-black transition-colors">
                Privacy policy
              </Link>
              <Link href="/refund" className="hover:text-black transition-colors">
                Refund policy
              </Link>
              <Link href="/terms" className="hover:text-black transition-colors">
                Terms of service
              </Link>
              <Link href="/shipping" className="hover:text-black transition-colors">
                Shipping policy
              </Link>
              <Link href="/contact" className="hover:text-black transition-colors">
                Contact information
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}