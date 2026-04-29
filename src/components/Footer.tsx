import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Shop: [
    { name: "All Categories", href: "/categories" },
    { name: "New Arrivals", href: "/new-arrivals" },
    { name: "Best Sellers", href: "/best-sellers" },
    { name: "Deals & Offers", href: "/deals" },
    { name: "Brands", href: "/brands" },
  ],
  "Customer Service": [
    { name: "Help Centre", href: "/help" },
    { name: "Track Order", href: "/track-order" },
    { name: "Returns & Refunds", href: "/returns" },
    { name: "Shipping Info", href: "/shipping" },
    { name: "Contact Us", href: "/contact" },
  ],
  Company: [
    { name: "About Catchola", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Sell on Catchola", href: "/sell" },
    { name: "Affiliate Programme", href: "/affiliates" },
    { name: "Press", href: "/press" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Accessibility", href: "/accessibility" },
  ],
};

const regions = [
  { name: "United Kingdom", domain: "catchola.shop", code: "gb" },
  { name: "Canada", domain: "catchola.ca", code: "ca" },
  { name: "France", domain: "catchola.fr", code: "fr" },
  { name: "Tunisia", domain: "catchola.tn", code: "tn" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Image
              src="/logo_with_name.png"
              alt="Catchola"
              width={120}
              height={35}
              className="h-8 w-auto brightness-0 invert mb-4"
            />
            <p className="text-sm text-gray-400 mb-6 max-w-xs">
              Your global marketplace for quality products from trusted vendors worldwide.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {["Facebook", "Instagram", "Twitter", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f25c05] transition-colors text-xs font-bold"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4 text-sm">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-[#f25c05] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Regions */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">
            Catchola Around the World
          </p>
          <div className="flex flex-wrap gap-3">
            {regions.map((region) => (
              <a
                key={region.domain}
                href={`https://${region.domain}`}
                className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#f25c05] transition-colors bg-white/5 px-3 py-1.5 rounded-full"
              >
                <Image
                    src={`https://flagcdn.com/w40/${region.code}.png`}
                    alt={region.name}
                    width={20}
                    height={15}
                    className="rounded-sm object-cover"
                    unoptimized
                  />
                <span>{region.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            &copy; 2026 Catchola. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>PayPal</span>
            <span>Apple Pay</span>
            <span>Google Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
