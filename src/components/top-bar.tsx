'use client'

import { useState } from 'react'
import Link from 'next/link';
import { Select, SelectTrigger, SelectContent, SelectValue } from '@/components/ui/select'
import { CountrySelectItem, CurrencySelectItem } from '@/components/ui/select'
import ReactCountryFlag from 'react-country-flag'
import { useCurrency } from '@/context/currency-context'
import { SOCIAL_LINKS } from '@/lib/constants';

type Country = {
  code: string
  name: string
  currency: string
  currencySymbol: string
}

const COUNTRIES: Country[] = [
  { code: 'PK', name: 'Pakistan', currency: 'PKR', currencySymbol: 'Rs' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', currencySymbol: '£' },
  { code: 'US', name: 'United States', currency: 'USD', currencySymbol: '$' },
]

export function TopBar() {
  const { currency, setCurrency } = useCurrency();
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0])
  const [selectedCurrency, setSelectedCurrency] = useState(COUNTRIES[0].currency)

  const handleCountryChange = (countryCode: string) => {
    const country = COUNTRIES.find(c => c.code === countryCode) || COUNTRIES[0]
    setSelectedCountry(country)
    setSelectedCurrency(country.currency)
    setCurrency(country.currency)
  }

  const handleCurrencyChange = (currencyValue: string) => {
    setSelectedCurrency(currencyValue)
    setCurrency(currencyValue)
  }

  return (
    <div className="bg-gray-100 text-sm pl py-2 border-b">
      <div className="container px-4 md:px-6 flex items-center justify-between">
        {/* Social Icons */}
        <div className="flex gap-4">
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

        {/* Welcome Note */}
        <div className="hidden md:block">
          <a href="/about" className="font-bold hover:text-primary transition duration-200">
            Welcome to Khaak Rang - Premium Clothing Brand ➤
          </a>
        </div>

        {/* Country and Currency Selectors */}
        <div className="flex items-center gap-4">
          {/* Country/Region Selector */}
          <Select 
            value={selectedCountry.code} 
            onValueChange={handleCountryChange}
          >
            <SelectTrigger 
              showLabel 
              aria-label="Country/region"
              className="px-2 hover:bg-gray-200"
            >
              <SelectValue>
                <div className="flex items-center gap-2">
                  <ReactCountryFlag 
                    countryCode={selectedCountry.code} 
                    svg 
                    style={{ width: '1em', height: '1em' }}
                  />
                  <span>{selectedCountry.name}</span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map(country => (
                <CountrySelectItem 
                  key={country.code} 
                  value={country.code}
                  countryCode={country.code}
                >
                  {country.name}
                </CountrySelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Currency Selector */}
          <Select 
            value={selectedCurrency} 
            onValueChange={handleCurrencyChange}
          >
            <SelectTrigger 
              showLabel 
              aria-label="Currency"
              className="px-2 hover:bg-gray-200"
            >
              <SelectValue>
                {selectedCurrency} {COUNTRIES.find(c => c.currency === selectedCurrency)?.currencySymbol}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map(country => (
                <CurrencySelectItem 
                  key={country.currency} 
                  value={country.currency}
                  countryName={country.name}
                >
                  {country.currency} {country.currencySymbol}
                </CurrencySelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}