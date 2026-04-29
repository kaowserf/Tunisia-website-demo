import Link from "next/link";

const categories = [
  { name: "Electronics", icon: "💻", count: 1200, color: "bg-blue-50 hover:bg-blue-100" },
  { name: "Clothing", icon: "👕", count: 3400, color: "bg-pink-50 hover:bg-pink-100" },
  { name: "Footwear", icon: "👟", count: 890, color: "bg-amber-50 hover:bg-amber-100" },
  { name: "Accessories", icon: "⌚", count: 670, color: "bg-purple-50 hover:bg-purple-100" },
  { name: "Home & Garden", icon: "🏡", count: 1500, color: "bg-green-50 hover:bg-green-100" },
  { name: "Sports & Outdoors", icon: "⚽", count: 430, color: "bg-red-50 hover:bg-red-100" },
  { name: "Perfumes & Cosmetics", icon: "🌸", count: 780, color: "bg-rose-50 hover:bg-rose-100" },
  { name: "Books", icon: "📚", count: 2100, color: "bg-yellow-50 hover:bg-yellow-100" },
  { name: "Grocery", icon: "🛒", count: 560, color: "bg-emerald-50 hover:bg-emerald-100" },
  { name: "Made in Tunisia", icon: "🧶", count: 340, color: "bg-orange-50 hover:bg-orange-100" },
];

export default function CategoryGrid() {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>
            <p className="text-gray-500 mt-1">Browse our wide selection of products</p>
          </div>
          <Link
            href="/categories"
            className="text-[#f25c05] hover:text-[#d94f04] font-medium text-sm flex items-center gap-1"
          >
            View All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/category/${cat.name.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
              className={`${cat.color} rounded-xl p-5 text-center transition-all hover:shadow-md group`}
            >
              <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">
                {cat.icon}
              </span>
              <h3 className="font-semibold text-gray-900 text-sm">{cat.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{cat.count.toLocaleString()}+ items</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
