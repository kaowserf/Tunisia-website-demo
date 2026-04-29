export default function PromoBanner() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Banner 1 */}
          <div className="bg-gradient-to-br from-[#f25c05] to-[#ff8a3d] rounded-2xl p-8 sm:p-10 text-white relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 text-[120px] opacity-10">
              🛍️
            </div>
            <p className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-2">
              Limited Time Offer
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">Up to 50% Off</h3>
            <p className="text-white/90 mb-6 text-sm">
              on selected electronics and accessories. Don&apos;t miss out!
            </p>
            <a
              href="/deals"
              className="inline-block bg-white text-[#f25c05] font-semibold px-6 py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm"
            >
              Shop Deals
            </a>
          </div>

          {/* Banner 2 */}
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#333] rounded-2xl p-8 sm:p-10 text-white relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 text-[120px] opacity-10">
              ✨
            </div>
            <p className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-2">
              New Collection
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">Spring 2026</h3>
            <p className="text-white/90 mb-6 text-sm">
              Discover the latest trends in fashion, footwear, and lifestyle.
            </p>
            <a
              href="/new-arrivals"
              className="inline-block bg-[#f25c05] text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-[#d94f04] transition-colors text-sm"
            >
              Explore Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
