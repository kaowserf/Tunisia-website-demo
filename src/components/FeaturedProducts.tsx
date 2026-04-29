import ProductCard, { Product } from "./ProductCard";

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones with Active Noise Cancelling",
    price: 49.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format",
    rating: 4,
    reviews: 234,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Classic Leather Crossbody Bag - Premium Quality",
    price: 34.99,
    originalPrice: 54.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&auto=format",
    rating: 5,
    reviews: 89,
    badge: "New",
  },
  {
    id: 3,
    name: "Smart Fitness Watch with Heart Rate Monitor",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&auto=format",
    rating: 4,
    reviews: 567,
  },
  {
    id: 4,
    name: "Organic Cotton T-Shirt - Unisex Fit",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&auto=format",
    rating: 4,
    reviews: 312,
  },
  {
    id: 5,
    name: "Running Shoes Ultra Lightweight Breathable",
    price: 64.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&auto=format",
    rating: 5,
    reviews: 445,
    badge: "Top Rated",
  },
  {
    id: 6,
    name: "Handcrafted Ceramic Vase - Made in Tunisia",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=400&fit=crop&auto=format",
    rating: 5,
    reviews: 67,
    badge: "Local",
  },
  {
    id: 7,
    name: "Professional Chef Knife Set - Stainless Steel",
    price: 44.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&h=400&fit=crop&auto=format",
    rating: 4,
    reviews: 198,
  },
  {
    id: 8,
    name: "Luxury Eau de Parfum - Unisex Fragrance 100ml",
    price: 55.99,
    originalPrice: 74.99,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop&auto=format",
    rating: 5,
    reviews: 156,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Featured Products
            </h2>
            <p className="text-gray-500 mt-1">Handpicked just for you</p>
          </div>
          <a
            href="/products"
            className="text-[#f25c05] hover:text-[#d94f04] font-medium text-sm flex items-center gap-1"
          >
            See All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
