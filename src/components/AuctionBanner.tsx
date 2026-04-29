import Link from "next/link";
import Image from "next/image";

// Sample live auction teasers shown on the homepage
const LIVE_AUCTIONS = [
  {
    id: 1,
    title: "2019 BMW 3 Series 320d M Sport",
    currentBid: 12750,
    bids: 34,
    endsIn: "2d 4h",
    urgent: false,
    // Unsplash free-to-use photo — BMW car
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 2,
    title: "Apple MacBook Pro 16\" M3 Pro",
    currentBid: 1840,
    bids: 18,
    endsIn: "6h 22m",
    urgent: true,
    // Unsplash — MacBook / laptop
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 3,
    title: "Rolex Submariner Date — Full Set",
    currentBid: 7200,
    bids: 51,
    endsIn: "1d 9h",
    urgent: false,
    // Unsplash — luxury watch
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=280&fit=crop&auto=format",
  },
  {
    id: 4,
    title: "Sony PlayStation 5 Disc Edition",
    currentBid: 285,
    bids: 27,
    endsIn: "3h 10m",
    urgent: true,
    // Unsplash — gaming console / controller
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=280&fit=crop&auto=format",
  },
];

function fmt(n: number) {
  return "£" + n.toLocaleString("en-GB");
}

export default function AuctionBanner() {
  return (
    <section className="py-10 sm:py-14 bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header row */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* Pulsing live dot */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                Live Auctions
              </h2>
              <p className="text-white/50 text-xs mt-0.5">Bid now — auctions ending soon</p>
            </div>
          </div>
          <Link
            href="/auction"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#f25c05] hover:text-[#ff8a3d] transition-colors"
          >
            See all auctions
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Auction cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {LIVE_AUCTIONS.map((item) => (
            <Link
              key={item.id}
              href="/auction"
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30"
            >
              {/* Product image */}
              <div className="relative h-44 overflow-hidden bg-gray-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  unoptimized
                />
                {/* Dark gradient overlay at bottom so text badges are readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* Urgency badge */}
                {item.urgent && (
                  <span className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse inline-block" />
                    Ending soon
                  </span>
                )}
                {/* Bid count pill bottom-right */}
                <span className="absolute bottom-2.5 right-2.5 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm">
                  {item.bids} bids
                </span>
              </div>

              {/* Card body */}
              <div className="p-4">
                <p className="text-white font-semibold text-sm leading-snug line-clamp-2 mb-3 group-hover:text-[#f25c05] transition-colors">
                  {item.title}
                </p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/40 text-[10px] uppercase tracking-wide font-medium">Current bid</p>
                    <p className="text-white font-extrabold text-lg leading-tight">{fmt(item.currentBid)}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-bold ${item.urgent ? "text-red-400" : "text-white/60"}`}>
                      ⏱ {item.endsIn}
                    </p>
                  </div>
                </div>
                {/* Bid button */}
                <div className="mt-3 w-full text-center py-2 rounded-lg bg-[#f25c05] group-hover:bg-[#d94f04] text-white text-xs font-bold transition-colors">
                  Place a bid →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#f25c05]/20 flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#f25c05">
                <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-sm">Hundreds of live auctions running now</p>
              <p className="text-white/40 text-xs">Cars, electronics, fashion, collectibles & more</p>
            </div>
          </div>
          <Link
            href="/auction"
            className="shrink-0 inline-flex items-center gap-2 bg-[#f25c05] hover:bg-[#d94f04] active:bg-[#b84304] text-white font-bold px-6 py-2.5 rounded-xl transition-colors text-sm"
          >
            Browse all auctions
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
