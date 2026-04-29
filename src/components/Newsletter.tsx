"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="bg-[#f25c05] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/15 mb-5">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
          Stay in the Loop
        </h2>
        <p className="text-white/80 mb-8 max-w-md mx-auto text-sm sm:text-base">
          Subscribe to get exclusive deals, new arrivals, and special offers delivered to your inbox.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 text-white font-semibold px-6 py-3.5 rounded-xl text-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            You&apos;re subscribed! Thanks for joining.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto"
          >
            {/* Input with envelope icon inside */}
            <div className="relative flex-1">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-white text-gray-900 text-sm placeholder-gray-400 border-2 border-transparent focus:border-white focus:outline-none transition-colors shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="h-12 px-7 bg-[#1a1a1a] hover:bg-black active:bg-[#111] text-white font-bold rounded-xl transition-colors text-sm cursor-pointer shadow-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-white/50 text-xs mt-4">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
