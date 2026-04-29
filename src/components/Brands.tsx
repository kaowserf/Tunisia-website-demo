import Image from "next/image";

const brands = [
  { name: "Nike",    slug: "nike",    color: "111111" },
  { name: "Adidas",  slug: "adidas",  color: "000000" },
  { name: "Samsung", slug: "samsung", color: "1428A0" },
  { name: "Apple",   slug: "apple",   color: "000000" },
  { name: "Zara",    slug: "zara",    color: "000000" },
  { name: "H&M",     slug: "hm",      color: "E50010" },
  { name: "Sony",    slug: "sony",    color: "000000" },
  { name: "Puma",    slug: "puma",    color: "000000" },
  { name: "Dell",    slug: "dell",    color: "007DB8" },
  { name: "LG",      slug: "lg",      color: "A50034" },
];

export default function Brands() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-2">
          Top Brands
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Shop from the brands you love and trust
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
          {brands.map((brand) => (
            <a
              key={brand.slug}
              href={`/brand/${brand.slug}`}
              className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center justify-center gap-3 hover:shadow-md hover:border-[#f25c05]/40 transition-all group"
            >
              {/* Real brand logo from simple-icons CDN */}
              <div className="h-10 w-full flex items-center justify-center">
                <Image
                  src={`https://cdn.simpleicons.org/${brand.slug}/${brand.color}`}
                  alt={`${brand.name} logo`}
                  width={64}
                  height={40}
                  className="object-contain max-h-10 w-auto transition-opacity group-hover:opacity-80"
                  unoptimized
                />
              </div>
              <span className="text-xs font-semibold text-gray-400 group-hover:text-[#f25c05] transition-colors">
                {brand.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
