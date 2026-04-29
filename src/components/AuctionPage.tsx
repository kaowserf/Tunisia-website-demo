"use client";

// =============================================================================
// AuctionPage.tsx — eBay UK-style Auction / Bidding Feature
// =============================================================================
// Sections:
//   1. MOCK DATA        — swap these objects for real API calls later
//   2. HELPERS          — formatGBP, bid increment tiers, timeAgo
//   3. useCountdown     — live countdown hook
//   4. CountdownTimer   — visual timer component
//   5. BidHistoryPanel  — expandable bid table
//   6. SellerPanel      — seller info sidebar card
//   7. SimilarItemsRow  — horizontal scroll cards
//   8. BidPanel         — bid form, auto-bid, modals, watchlist
//   9. AuctionPage      — main two-column layout export
// =============================================================================

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

// =============================================================================
// 1. MOCK DATA
// =============================================================================
const MOCK_PRODUCT = {
  id: "bmw-320d-2019",
  title: "2019 BMW 3 Series 320d M Sport — Low Mileage",
  condition: "Used",
  startingBid: 8500,
  currentBid: 12750,
  reservePrice: 11000,
  buyItNow: 15500,
  bidCount: 34,
  watchers: 241,
  auctionEndsAt: Date.now() + 2 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000,
  postage: "Free collection or £150 delivery",
  estimatedDelivery: "2–5 business days",
  seller: {
    username: "bm_autotrader_uk",
    feedbackPercent: 99.1,
    feedbackCount: 847,
    memberSince: "March 2014",
    location: "Manchester, United Kingdom",
  },
  images: [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&h=600&fit=crop&auto=format", // BMW side profile
    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&h=600&fit=crop&auto=format", // BMW interior
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=900&h=600&fit=crop&auto=format", // BMW rear
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&h=600&fit=crop&auto=format", // BMW front
  ],
  description:
    "Excellent condition 2019 BMW 3 Series 320d M Sport. Full service history, low mileage, one previous owner. MOT until December 2025. Comes with full M Sport body kit, 19\" alloy wheels, heated seats, parking sensors front & rear, reverse camera, and BMW navigation system.",
};

const MOCK_BID_HISTORY: BidEntry[] = [
  { bidder: "j***n",    amount: 12750, timestamp: Date.now() - 1000 * 60 * 22 },
  { bidder: "auto***r", amount: 12500, timestamp: Date.now() - 1000 * 60 * 45 },
  { bidder: "t***s",    amount: 12250, timestamp: Date.now() - 1000 * 60 * 78 },
  { bidder: "p***7",    amount: 12000, timestamp: Date.now() - 1000 * 60 * 110 },
  { bidder: "car***uk", amount: 11750, timestamp: Date.now() - 1000 * 60 * 150 },
  { bidder: "j***n",    amount: 11500, timestamp: Date.now() - 1000 * 60 * 200 },
  { bidder: "m***e",    amount: 11250, timestamp: Date.now() - 1000 * 60 * 260 },
  { bidder: "r***d",    amount: 11000, timestamp: Date.now() - 1000 * 60 * 330 },
  { bidder: "auto***r", amount: 10750, timestamp: Date.now() - 1000 * 60 * 400 },
  { bidder: "b***2",    amount: 10500, timestamp: Date.now() - 1000 * 60 * 480 },
  { bidder: "t***s",    amount: 10250, timestamp: Date.now() - 1000 * 60 * 560 },
  { bidder: "p***7",    amount: 10000, timestamp: Date.now() - 1000 * 60 * 640 },
  { bidder: "car***uk", amount:  9750, timestamp: Date.now() - 1000 * 60 * 720 },
  { bidder: "m***e",    amount:  9500, timestamp: Date.now() - 1000 * 60 * 820 },
  { bidder: "r***d",    amount:  9250, timestamp: Date.now() - 1000 * 60 * 900 },
  { bidder: "b***2",    amount:  9000, timestamp: Date.now() - 1000 * 60 * 990 },
  { bidder: "j***n",    amount:  8750, timestamp: Date.now() - 1000 * 60 * 1080 },
];

const SIMILAR_ITEMS = [
  {
    id: 1, title: "2018 BMW 3 Series 318i Sport",
    currentBid:  9800, bids: 21, endsIn: "1d 6h",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 2, title: "2020 Mercedes C-Class C200 AMG Line",
    currentBid: 18500, bids: 12, endsIn: "3d 2h",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 3, title: "2019 Audi A4 2.0 TDI S Line",
    currentBid: 14200, bids: 28, endsIn: "9h 12m",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 4, title: "2017 BMW 5 Series 520d M Sport",
    currentBid: 11600, bids: 19, endsIn: "2d 14h",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 5, title: "2021 Volkswagen Passat 2.0 TDI R-Line",
    currentBid: 16900, bids:  8, endsIn: "4d 1h",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 6, title: "2019 Ford Mondeo 2.0 EcoBlue Titanium",
    currentBid:  7400, bids: 33, endsIn: "4h 38m",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=280&fit=crop&auto=format",
  },
];

// =============================================================================
// 2. HELPERS
// =============================================================================
interface BidEntry { bidder: string; amount: number; timestamp: number; }

const fmt = (n: number) => "£" + n.toLocaleString("en-GB");

function getBidIncrement(b: number) {
  if (b < 100)  return 1;
  if (b < 500)  return 5;
  if (b < 1000) return 10;
  if (b < 5000) return 25;
  return 50;
}
const minNextBid = (b: number) => b + getBidIncrement(b);

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60)  return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60)  return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24)  return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

// =============================================================================
// 3. useCountdown
// =============================================================================
interface TLeft { days: number; hours: number; minutes: number; seconds: number; total: number; }

function useCountdown(endsAt: number): TLeft {
  function calc(end: number): TLeft {
    const total = Math.max(0, end - Date.now());
    return {
      total,
      days:    Math.floor(total / 864e5),
      hours:   Math.floor((total / 36e5) % 24),
      minutes: Math.floor((total / 6e4) % 60),
      seconds: Math.floor((total / 1e3) % 60),
    };
  }
  const [tl, setTl] = useState<TLeft>(() => calc(endsAt));
  useEffect(() => {
    const id = setInterval(() => setTl(calc(endsAt)), 1000);
    return () => clearInterval(id);
  }, [endsAt]);
  return tl;
}

// =============================================================================
// 4. CountdownTimer
// =============================================================================
function CountdownTimer({ endsAt }: { endsAt: number }) {
  const t = useCountdown(endsAt);

  if (t.total === 0) {
    return (
      <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-center">
        <span className="text-red-600 font-bold text-base">Auction Ended</span>
      </div>
    );
  }

  const urgent   = t.total < 36e5;          // < 1 h
  const warning  = !urgent && t.total < 864e5; // < 24 h

  const wrapCls  = urgent  ? "bg-red-50 border-red-400"
                 : warning ? "bg-amber-50 border-amber-400"
                 :           "bg-emerald-50 border-emerald-400";
  const labelCls = urgent  ? "text-red-600"
                 : warning ? "text-amber-700"
                 :           "text-emerald-700";
  const boxCls   = urgent  ? "border-red-300 text-red-700"
                 : warning ? "border-amber-300 text-amber-700"
                 :           "border-emerald-300 text-emerald-700";

  const units = [
    { label: "Days",    value: t.days },
    { label: "Hrs",     value: t.hours },
    { label: "Min",     value: t.minutes },
    { label: "Sec",     value: t.seconds },
  ];

  return (
    <div className={`rounded-xl border-2 px-4 py-3 ${wrapCls}`}>
      <div className="flex items-center justify-between mb-2.5">
        <span className={`text-xs font-semibold uppercase tracking-wider ${labelCls}`}>
          Time remaining
        </span>
        {urgent && (
          <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wide">
            ENDING SOON
          </span>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {units.map(({ label, value }) => (
          <div key={label} className={`flex flex-col items-center bg-white rounded-lg border py-2 ${boxCls}`}>
            <span className={`text-2xl font-black leading-none tabular-nums ${labelCls}`}>
              {String(value).padStart(2, "0")}
            </span>
            <span className={`text-[10px] font-semibold uppercase mt-1 ${labelCls}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// 5. BidHistoryPanel
// =============================================================================
function BidHistoryPanel({ bids, totalBids }: { bids: BidEntry[]; totalBids: number }) {
  const [open, setOpen]       = useState(false);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? bids : bids.slice(0, 10);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mt-4">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-4 py-3.5 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-bold text-gray-900 text-sm">Bid history ({totalBids} bids)</span>
        <svg
          width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="#6b7280" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          className="transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Bidder</th>
                <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Bid</th>
                <th className="px-4 py-2.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Time</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((bid, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-100 ${
                    i === 0 ? "bg-emerald-50" : i % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                  }`}
                >
                  <td className="px-4 py-2.5 text-gray-700 font-medium">
                    {i === 0 && (
                      <span className="inline-block bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mr-2 leading-none">
                        TOP
                      </span>
                    )}
                    {bid.bidder}
                  </td>
                  <td className={`px-4 py-2.5 text-right font-bold ${i === 0 ? "text-emerald-700" : "text-gray-900"}`}>
                    {fmt(bid.amount)}
                  </td>
                  <td className="px-4 py-2.5 text-right text-gray-400 text-xs">{timeAgo(bid.timestamp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {bids.length > 10 && (
            <div className="text-center py-3">
              <button
                onClick={() => setShowAll(v => !v)}
                className="text-blue-600 hover:text-blue-800 text-sm font-semibold underline cursor-pointer"
              >
                {showAll ? "Show fewer bids" : `Show all ${bids.length} bids`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 6. SellerPanel
// =============================================================================
function SellerPanel({ seller }: { seller: typeof MOCK_PRODUCT["seller"] }) {
  const initials  = seller.username.slice(0, 2).toUpperCase();
  const starFill  = Math.round((seller.feedbackPercent / 100) * 5);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">About the seller</h3>

      {/* Avatar + name */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-700 to-blue-500 flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow">
          {initials}
        </div>
        <div>
          <p className="font-bold text-gray-900 text-sm leading-tight">{seller.username}</p>
          <div className="flex items-center gap-1 mt-1">
            {[1, 2, 3, 4, 5].map(s => (
              <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill={s <= starFill ? "#f59e0b" : "#e5e7eb"} stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
            <span className="text-emerald-600 font-bold text-xs ml-1">{seller.feedbackPercent}%</span>
          </div>
        </div>
      </div>

      {/* Meta rows */}
      <div className="space-y-2.5 text-xs text-gray-600 mb-4">
        <div className="flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span><strong className="text-gray-800">{seller.feedbackCount.toLocaleString()}</strong> feedback</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>Member since {seller.memberSince}</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>{seller.location}</span>
        </div>
      </div>

      {/* Links */}
      <div className="border-t border-gray-100 pt-3 space-y-2">
        <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-xs font-semibold hover:underline">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Contact seller
        </a>
        <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-xs font-semibold hover:underline">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          See other items from this seller
        </a>
      </div>
    </div>
  );
}

// =============================================================================
// 7. SimilarItemsRow
// =============================================================================
function SimilarItemsRow() {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Similar listings</h3>
      <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "thin" }}>
        {SIMILAR_ITEMS.map(item => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => {
              const w = window as unknown as Record<string, unknown>;
              if (typeof w.sendPrompt === "function") (w.sendPrompt as (s: string) => void)(`Show me details for ${item.title}`);
            }}
            onKeyDown={e => e.key === "Enter" && e.currentTarget.click()}
            className="flex-none w-44 bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {/* Real image */}
            <div className="relative h-28 bg-gray-100 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="176px"
                unoptimized
              />
            </div>
            <div className="p-3">
              <p className="text-xs font-semibold text-gray-800 leading-snug line-clamp-2 mb-2">{item.title}</p>
              <p className="text-sm font-extrabold text-gray-900">{fmt(item.currentBid)}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[11px] text-gray-400">{item.bids} bids</span>
                <span className="text-[11px] text-gray-400">{item.endsIn}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// 8. BidPanel
// =============================================================================
interface BidPanelProps {
  product: typeof MOCK_PRODUCT;
  bids: BidEntry[];
  onBidPlaced: (amount: number) => void;
}

function BidPanel({ product, bids: _bids, onBidPlaced }: BidPanelProps) {
  const t          = useCountdown(product.auctionEndsAt);
  const ended      = t.total === 0;
  const reserveMet = product.currentBid >= product.reservePrice;
  const minBid     = minNextBid(product.currentBid);

  // Bid form state
  const [bidVal, setBidVal]           = useState(String(minBid));
  const [bidErr, setBidErr]           = useState("");
  const [modal, setModal]             = useState(false);
  const [success, setSuccess]         = useState(false);
  const [outbid]                      = useState(false);
  const [animating, setAnimating]     = useState(false);

  // Watchlist
  const [watching, setWatching]       = useState(false);
  const [watchCount, setWatchCount]   = useState(product.watchers);

  // Auto-bid
  const [abOpen, setAbOpen]           = useState(false);
  const [abVal, setAbVal]             = useState("");
  const [abMax, setAbMax]             = useState<number | null>(null);
  const [abErr, setAbErr]             = useState("");
  const [abExceeded, setAbExceeded]   = useState(false);

  const bidRef = useRef<HTMLInputElement>(null);

  const parsedBid = parseFloat(bidVal.replace(/[£,]/g, "")) || 0;

  const toggleWatch = () => {
    setWatching(v => { setWatchCount(c => v ? c - 1 : c + 1); return !v; });
  };

  const openModal = () => {
    setBidErr("");
    if (!bidVal.trim() || isNaN(parsedBid)) {
      setBidErr("Please enter a valid bid amount."); bidRef.current?.focus(); return;
    }
    if (parsedBid < minBid) {
      setBidErr(`Minimum bid is ${fmt(minBid)}.`); bidRef.current?.focus(); return;
    }
    setModal(true);
  };

  const confirmBid = () => {
    setModal(false);
    setAnimating(true);
    setTimeout(() => {
      onBidPlaced(parsedBid);
      setAnimating(false);
      setSuccess(true);
      if (abMax !== null && parsedBid > abMax) setAbExceeded(true);
      setTimeout(() => setSuccess(false), 5000);
    }, 500);
  };

  const setAutoBid = () => {
    setAbErr("");
    const v = parseFloat(abVal.replace(/[£,]/g, ""));
    if (!abVal.trim() || isNaN(v))          { setAbErr("Enter a valid amount."); return; }
    if (v <= product.currentBid)            { setAbErr(`Must exceed current bid of ${fmt(product.currentBid)}.`); return; }
    setAbMax(v); setAbExceeded(false);
  };

  return (
    <div className="space-y-3">

      {/* ── Success banner ── */}
      {success && (
        <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-300 rounded-xl px-4 py-3 animate-[slideIn_0.3s_ease]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-emerald-800 font-bold text-sm">You are the highest bidder!</span>
        </div>
      )}
      {outbid && (
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-300 rounded-xl px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span className="text-amber-800 font-semibold text-sm">You&apos;ve been outbid. Increase your bid to stay in the lead.</span>
        </div>
      )}

      {/* ── Main info card ── */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {/* Header strip */}
        <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
            {product.condition}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>{product.seller.username}</span>
            <span className="text-emerald-600 font-bold">★ {product.seller.feedbackPercent}%</span>
          </div>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Current bid */}
          <div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Current bid</p>
            <div className="flex items-baseline gap-3">
              <span
                className="text-4xl font-black tracking-tight transition-colors duration-500"
                style={{ color: animating ? "#16a34a" : "#111827" }}
              >
                {fmt(product.currentBid)}
              </span>
              <span className="text-sm text-gray-400 font-medium">{product.bidCount} bids</span>
            </div>
            <div className="mt-1.5">
              {reserveMet
                ? <span className="text-emerald-600 text-xs font-bold">✓ Reserve price met</span>
                : <span className="text-amber-600 text-xs font-semibold">Reserve price not yet met</span>}
            </div>
          </div>

          {/* Postage */}
          <div className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="shrink-0"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            <span>{product.postage}</span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-500">Est. {product.estimatedDelivery}</span>
          </div>

          {/* Countdown */}
          <CountdownTimer endsAt={product.auctionEndsAt} />

          {/* Watchlist row */}
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={toggleWatch}
              className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                watching
                  ? "bg-red-50 border-red-300 text-red-600"
                  : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
              aria-label={watching ? "Remove from watchlist" : "Add to watchlist"}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill={watching ? "#ef4444" : "none"} stroke={watching ? "#ef4444" : "#9ca3af"} strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {watching ? "Watching" : "Add to watchlist"}
            </button>
            <span className="text-xs text-gray-400 font-medium">{watchCount.toLocaleString()} watching</span>
          </div>
        </div>
      </div>

      {/* ── Buy It Now ── */}
      {product.buyItNow && !ended && (
        <button className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-base rounded-xl transition-colors cursor-pointer shadow-sm">
          Buy It Now — {fmt(product.buyItNow)}
        </button>
      )}

      {/* ── Bid form card ── */}
      {!ended && (
        <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
          <h3 className="font-bold text-gray-900">Place a bid</h3>

          {/* Input row */}
          <div>
            <p className="text-xs text-gray-400 mb-1.5">Enter {fmt(minBid)} or more</p>
            <div className="flex gap-2.5">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-gray-500 text-base pointer-events-none">£</span>
                <input
                  ref={bidRef}
                  type="text"
                  inputMode="numeric"
                  value={bidVal}
                  onChange={e => { setBidVal(e.target.value); setBidErr(""); }}
                  onKeyDown={e => e.key === "Enter" && openModal()}
                  className={`w-full h-11 pl-7 pr-3 border-2 rounded-lg text-base font-bold text-gray-900 outline-none transition-colors focus:border-blue-500 ${bidErr ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                  aria-label="Bid amount in pounds"
                  aria-describedby={bidErr ? "bid-error" : undefined}
                />
              </div>
              <button
                onClick={openModal}
                className="px-5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Place bid
              </button>
            </div>
            {bidErr && (
              <p id="bid-error" className="flex items-center gap-1.5 text-red-600 text-xs font-semibold mt-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {bidErr}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-1.5">Bid increment: {fmt(getBidIncrement(product.currentBid))}</p>
          </div>

          {/* ── Auto-bid ── */}
          <div className="border-t border-gray-100 pt-4">
            <button
              onClick={() => setAbOpen(v => !v)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold text-sm cursor-pointer"
              aria-expanded={abOpen}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                className="transition-transform duration-200"
                style={{ transform: abOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                <polyline points="6 9 12 15 18 9"/>
              </svg>
              Set maximum bid (auto-bid)
            </button>

            {abOpen && (
              <div className="mt-3 space-y-2.5">
                <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2.5 text-xs text-blue-800 leading-relaxed">
                  <strong>How it works:</strong> We&apos;ll bid on your behalf up to your maximum. You only pay the minimum increment above the next highest bidder.
                </div>

                {abMax !== null && !abExceeded ? (
                  <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-300 rounded-lg px-3 py-2.5">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    <span className="text-emerald-800 font-bold text-xs flex-1">Auto-bid active: up to {fmt(abMax)}</span>
                    <button onClick={() => setAbMax(null)} className="text-gray-400 hover:text-gray-600 text-xs font-semibold cursor-pointer">Change</button>
                  </div>
                ) : (
                  <>
                    {abExceeded && (
                      <div className="bg-red-50 border border-red-300 rounded-lg px-3 py-2.5 text-red-700 text-xs font-semibold">
                        ⚠ Your maximum bid has been exceeded. Update your max to continue.
                      </div>
                    )}
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-bold text-gray-500 text-sm pointer-events-none">£</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={abVal}
                          onChange={e => { setAbVal(e.target.value); setAbErr(""); }}
                          placeholder={`e.g. ${fmt(product.currentBid + 500)}`}
                          className={`w-full h-10 pl-6 pr-3 border-2 rounded-lg text-sm font-semibold text-gray-900 outline-none transition-colors focus:border-blue-500 ${abErr ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                          aria-label="Maximum auto-bid amount"
                        />
                      </div>
                      <button
                        onClick={setAutoBid}
                        className="px-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm rounded-lg transition-colors cursor-pointer"
                      >
                        Set max
                      </button>
                    </div>
                    {abErr && <p className="text-red-600 text-xs font-semibold">{abErr}</p>}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Confirmation modal ── */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4"
          onClick={e => e.target === e.currentTarget && setModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-[modalIn_0.2s_ease]">
            <h2 id="modal-title" className="text-xl font-extrabold text-gray-900 mb-1">Confirm your bid</h2>
            <p className="text-sm text-gray-400 mb-5">Review the details before you commit.</p>

            <div className="bg-gray-50 rounded-xl p-4 space-y-3 mb-5 text-sm">
              {[
                { label: "Item",      value: product.title,           className: "font-semibold text-gray-800 text-right max-w-[55%]" },
                { label: "Seller",    value: product.seller.username,  className: "font-semibold text-gray-800" },
                { label: "Condition", value: product.condition,        className: "font-semibold text-gray-800" },
                { label: "Postage",   value: product.postage,          className: "font-semibold text-gray-800 text-right" },
              ].map(({ label, value, className }) => (
                <div key={label} className="flex items-start justify-between gap-4">
                  <span className="text-gray-400 shrink-0">{label}</span>
                  <span className={className}>{value}</span>
                </div>
              ))}
              {/* Bid amount prominent */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-gray-500 font-medium">Your bid</span>
                <span className="text-2xl font-black text-blue-600">{fmt(parsedBid)}</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 mb-5 leading-relaxed">
              By confirming, you commit to purchasing this item if you are the winning bidder. All bids are legally binding.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setModal(false)}
                className="flex-1 py-3 border-2 border-gray-200 hover:border-gray-300 rounded-xl text-gray-700 font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmBid}
                className="flex-[2] py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl transition-colors cursor-pointer"
                // eslint-disable-next-line jsx-a11y/no-autofocus
                autoFocus
              >
                Confirm — {fmt(parsedBid)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 9. AuctionPage (main export)
// =============================================================================
export default function AuctionPage() {
  const [product, setProduct] = useState(MOCK_PRODUCT);
  const [bids, setBids]       = useState<BidEntry[]>(MOCK_BID_HISTORY);
  const [activeImg, setImg]   = useState(0);

  const onBidPlaced = useCallback((amount: number) => {
    setProduct(p => ({ ...p, currentBid: amount, bidCount: p.bidCount + 1 }));
    setBids(prev => [{ bidder: "y***u", amount, timestamp: Date.now() }, ...prev]);
  }, []);

  return (
    <>
      {/* Global keyframes */}
      <style>{`
        @keyframes slideIn  { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes modalIn  { from { opacity:0; transform:scale(.96) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 py-6 pb-16">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-5 flex-wrap">
          <a href="/" className="text-blue-600 hover:underline font-medium">Home</a>
          <span>/</span>
          <a href="#" className="text-blue-600 hover:underline font-medium">Cars &amp; Vans</a>
          <span>/</span>
          <a href="#" className="text-blue-600 hover:underline font-medium">BMW</a>
          <span>/</span>
          <span className="text-gray-600 font-medium">3 Series</span>
        </nav>

        {/* ═══ Two-column grid ═══ */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">

          {/* ── Left: images + content ── */}
          <div className="min-w-0">

            {/* Title (mobile shows above images) */}
            <h1 className="lg:hidden text-xl font-extrabold text-gray-900 leading-snug mb-4">
              {product.title}
            </h1>

            {/* Main image — real photo with slide transition */}
            <div className="relative bg-gray-900 rounded-2xl border border-gray-200 overflow-hidden mb-3"
              style={{ aspectRatio: "16/9" }}>
              {product.images.map((src, i) => (
                <div
                  key={i}
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ opacity: i === activeImg ? 1 : 0, zIndex: i === activeImg ? 1 : 0 }}
                >
                  <Image
                    src={src}
                    alt={`${product.title} — photo ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    priority={i === 0}
                    unoptimized
                  />
                </div>
              ))}

              {/* Photo counter pill */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm z-10">
                {activeImg + 1} / {product.images.length}
              </div>

              {/* Prev / Next arrows */}
              <button
                onClick={() => setImg(i => (i - 1 + product.images.length) % product.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition cursor-pointer"
                aria-label="Previous image"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <button
                onClick={() => setImg(i => (i + 1) % product.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition cursor-pointer"
                aria-label="Next image"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>

            {/* Thumbnails — real photos */}
            <div className="flex gap-2 mb-6">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setImg(i)}
                  className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                    i === activeImg ? "border-blue-500 shadow-md" : "border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`View photo ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                    unoptimized
                  />
                </button>
              ))}
            </div>

            {/* Title (desktop) */}
            <h1 className="hidden lg:block text-2xl font-extrabold text-gray-900 leading-snug mb-5">
              {product.title}
            </h1>

            {/* Description card */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Item description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Item details table */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
              <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Item details</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { label: "Condition",   value: product.condition },
                  { label: "Starting bid", value: fmt(product.startingBid) },
                  { label: "Location",    value: product.seller.location },
                  { label: "Postage",     value: product.postage },
                  { label: "Delivery",    value: `Est. ${product.estimatedDelivery}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex px-5 py-2.5 text-sm">
                    <span className="w-36 text-gray-400 shrink-0">{label}</span>
                    <span className="font-medium text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bid history */}
            <BidHistoryPanel bids={bids} totalBids={product.bidCount} />

            {/* Similar items */}
            <SimilarItemsRow />
          </div>

          {/* ── Right: bid panel + seller ── */}
          <div className="space-y-4">
            <BidPanel product={product} bids={bids} onBidPlaced={onBidPlaced} />
            <SellerPanel seller={product.seller} />
          </div>
        </div>
      </div>
    </>
  );
}
