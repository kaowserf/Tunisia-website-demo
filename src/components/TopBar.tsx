"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const countries = [
  { code: "gb", name: "United Kingdom", currency: "GBP", symbol: "£", domain: "catchola.shop" },
  { code: "ca", name: "Canada", currency: "CAD", symbol: "CA$", domain: "catchola.ca" },
  { code: "fr", name: "France", currency: "EUR", symbol: "€", domain: "catchola.fr" },
  { code: "us", name: "United States", currency: "USD", symbol: "$", domain: "catchola.us" },
  { code: "de", name: "Germany", currency: "EUR", symbol: "€", domain: "catchola.de" },
  { code: "it", name: "Italy", currency: "EUR", symbol: "€", domain: "catchola.it" },
  { code: "tn", name: "Tunisia", currency: "TND", symbol: "د.ت", domain: "catchola.tn" },
];

function FlagIcon({ code, size = 20 }: { code: string; size?: number }) {
  return (
    <Image
      src={`https://flagcdn.com/w40/${code}.png`}
      alt={code.toUpperCase()}
      width={size}
      height={Math.round(size * 0.75)}
      className="rounded-sm object-cover"
      unoptimized
    />
  );
}

const currencies = [
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "CAD", symbol: "CA$", name: "Canadian Dollar" },
  { code: "TND", symbol: "د.ت", name: "Tunisian Dinar" },
];

export default function TopBar() {
  const [countryOpen, setCountryOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);

  const countryRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-[#1a1a1a] text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-9">
        <span className="text-gray-300 text-xs hidden sm:block">
          Free shipping on orders over £50
        </span>

        <div className="flex items-center gap-4 ml-auto">
          {/* Country/Region Selector */}
          <div ref={countryRef} className="relative">
            <button
              onClick={() => { setCountryOpen(!countryOpen); setCurrencyOpen(false); }}
              className="flex items-center gap-1.5 hover:text-[#f25c05] transition-colors cursor-pointer"
            >
              <FlagIcon code={selectedCountry.code} />
              <span className="hidden sm:inline">{selectedCountry.name}</span>
              <span className="sm:hidden">{selectedCountry.code.toUpperCase()}</span>
              <svg className={`w-3 h-3 transition-transform ${countryOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {countryOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white text-gray-900 rounded-lg shadow-xl border border-gray-200 w-64 z-50 overflow-hidden">
                <div className="px-3 py-2 bg-gray-50 border-b border-gray-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Choose your country/region
                  </span>
                </div>
                <div className="py-1 custom-scrollbar max-h-64 overflow-y-auto">
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        setSelectedCountry(country);
                        const matchedCurrency = currencies.find((c) => c.code === country.currency);
                        if (matchedCurrency) setSelectedCurrency(matchedCurrency);
                        setCountryOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-[#fff3eb] transition-colors cursor-pointer ${
                        selectedCountry.code === country.code ? "bg-[#fff3eb]" : ""
                      }`}
                    >
                      <FlagIcon code={country.code} size={24} />
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{country.name}</span>
                        <span className="text-xs text-gray-500">{country.domain}</span>
                      </div>
                      {selectedCountry.code === country.code && (
                        <svg className="w-4 h-4 text-[#f25c05] ml-auto" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="w-px h-4 bg-gray-600" />

          {/* Currency Selector */}
          <div ref={currencyRef} className="relative">
            <button
              onClick={() => { setCurrencyOpen(!currencyOpen); setCountryOpen(false); }}
              className="flex items-center gap-1.5 hover:text-[#f25c05] transition-colors cursor-pointer"
            >
              <span className="font-medium">{selectedCurrency.symbol}</span>
              <span>{selectedCurrency.code}</span>
              <svg className={`w-3 h-3 transition-transform ${currencyOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {currencyOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white text-gray-900 rounded-lg shadow-xl border border-gray-200 w-56 z-50 overflow-hidden">
                <div className="px-3 py-2 bg-gray-50 border-b border-gray-200">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Choose currency
                  </span>
                </div>
                <div className="py-1">
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => { setSelectedCurrency(currency); setCurrencyOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3 py-2 hover:bg-[#fff3eb] transition-colors cursor-pointer ${
                        selectedCurrency.code === currency.code ? "bg-[#fff3eb]" : ""
                      }`}
                    >
                      <span className="text-sm font-bold w-8">{currency.symbol}</span>
                      <div className="flex flex-col items-start">
                        <span className="text-sm font-medium">{currency.code}</span>
                        <span className="text-xs text-gray-500">{currency.name}</span>
                      </div>
                      {selectedCurrency.code === currency.code && (
                        <svg className="w-4 h-4 text-[#f25c05] ml-auto" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
