"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

// Categories shown directly in the bar (fits without scrolling)
const PRIMARY_CATS = [
  "Electronics",
  "Clothing",
  "Footwear",
  "Accessories",
  "Home & Garden",
  "Sports & Outdoors",
];

// Categories hidden under "More ▾"
const MORE_CATS = [
  "Perfumes & Cosmetics",
  "Books",
  "Grocery",
  "Made in Tunisia",
];

function catHref(cat: string) {
  return `/category/${cat.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const moreRef = useRef<HTMLDivElement>(null);

  // Close "More" dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      {/* ── Main Navbar row ── */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo_with_name.png"
              alt="Catchola"
              width={140}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden sm:block">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands, categories..."
                className="w-full h-10 pl-4 pr-12 rounded-lg border-2 border-gray-200 focus:border-[#f25c05] focus:outline-none transition-colors text-sm"
              />
              <button className="absolute right-0 top-0 h-10 w-11 flex items-center justify-center bg-[#f25c05] hover:bg-[#d94f04] rounded-r-lg transition-colors cursor-pointer">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-3 ml-auto sm:ml-0">
            {/* Account */}
            <Link href="/account" className="flex flex-col items-center text-gray-700 hover:text-[#f25c05] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-[10px] mt-0.5 hidden lg:block">Account</span>
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist" className="flex flex-col items-center text-gray-700 hover:text-[#f25c05] transition-colors relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-[10px] mt-0.5 hidden lg:block">Wishlist</span>
              <span className="absolute -top-1 -right-1 bg-[#f25c05] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </Link>

            {/* Cart */}
            <Link href="/cart" className="flex flex-col items-center text-gray-700 hover:text-[#f25c05] transition-colors relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span className="text-[10px] mt-0.5 hidden lg:block">Cart</span>
              <span className="absolute -top-1 -right-1 bg-[#f25c05] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="sm:hidden text-gray-700 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-3">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-10 pl-4 pr-12 rounded-lg border-2 border-gray-200 focus:border-[#f25c05] focus:outline-none transition-colors text-sm"
            />
            <button className="absolute right-0 top-0 h-10 w-11 flex items-center justify-center bg-[#f25c05] hover:bg-[#d94f04] rounded-r-lg transition-colors cursor-pointer">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ── Categories Bar (desktop) ── */}
      <div className="bg-[#f25c05] text-white hidden sm:block">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center h-10 text-sm font-medium gap-0.5">

            {/* All Categories */}
            <Link
              href="/categories"
              className="flex items-center gap-1.5 px-3 py-1 rounded hover:bg-white/20 transition-colors whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              All Categories
            </Link>

            <div className="w-px h-5 bg-white/30 mx-1" />

            {/* Live Auctions — highlighted */}
            <Link
              href="/auction"
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/20 hover:bg-white/30 transition-colors whitespace-nowrap font-bold"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
              </svg>
              Live Auctions
            </Link>

            <div className="w-px h-5 bg-white/30 mx-1" />

            {/* Primary categories — shown directly */}
            {PRIMARY_CATS.map((cat) => (
              <Link
                key={cat}
                href={catHref(cat)}
                className="px-2.5 py-1 rounded hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                {cat}
              </Link>
            ))}

            {/* More ▾ dropdown */}
            <div ref={moreRef} className="relative ml-0.5">
              <button
                onClick={() => setMoreOpen((v) => !v)}
                className="flex items-center gap-1 px-2.5 py-1 rounded hover:bg-white/20 transition-colors whitespace-nowrap cursor-pointer font-medium"
                aria-expanded={moreOpen}
                aria-haspopup="true"
              >
                More
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200"
                  style={{ transform: moreOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown panel */}
              {moreOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 min-w-[200px] z-50">
                  {MORE_CATS.map((cat) => (
                    <Link
                      key={cat}
                      href={catHref(cat)}
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2.5 text-gray-700 hover:bg-[#fff3eb] hover:text-[#f25c05] text-sm transition-colors"
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}
            </div>

          </nav>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="sm:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="py-2">
            {/* Live Auctions */}
            <Link
              href="/auction"
              className="flex items-center gap-2 px-4 py-2.5 bg-[#fff3eb] text-[#f25c05] font-bold hover:bg-[#ffe4d0] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
              </svg>
              Live Auctions
            </Link>

            {/* All categories in mobile */}
            {[...PRIMARY_CATS, ...MORE_CATS].map((cat) => (
              <Link
                key={cat}
                href={catHref(cat)}
                className="block px-4 py-2.5 text-gray-700 hover:bg-[#fff3eb] hover:text-[#f25c05] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
