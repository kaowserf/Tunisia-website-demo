"use client";

import { useState, useEffect } from "react";

const slides = [
  {
    title: "Welcome to Catchola",
    subtitle: "Your Global Marketplace",
    description: "Discover thousands of products from trusted vendors worldwide. Electronics, fashion, home essentials and more.",
    cta: "Shop Now",
    ctaLink: "/categories",
    bg: "from-[#f25c05] to-[#ff8a3d]",
  },
  {
    title: "New Arrivals",
    subtitle: "Fresh Styles Every Week",
    description: "Be the first to explore our latest collections in clothing, footwear, and accessories.",
    cta: "Explore New In",
    ctaLink: "/new-arrivals",
    bg: "from-[#1a1a1a] to-[#333]",
  },
  {
    title: "Made in Tunisia",
    subtitle: "Authentic Local Products",
    description: "Support local artisans and discover unique, handcrafted products from Tunisia.",
    cta: "Discover",
    ctaLink: "/category/made-in-tunisia",
    bg: "from-[#0d4f3c] to-[#1a8a6a]",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className={`bg-gradient-to-r ${slide.bg} transition-all duration-700`}>
      <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-white/80 text-sm font-medium uppercase tracking-widest mb-2">
            {slide.subtitle}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {slide.title}
          </h1>
          <p className="text-white/90 text-lg sm:text-xl mb-8 leading-relaxed max-w-lg">
            {slide.description}
          </p>
          <a
            href={slide.ctaLink}
            className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold px-8 py-3.5 rounded-lg hover:bg-gray-100 transition-colors text-sm"
          >
            {slide.cta}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === current ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
