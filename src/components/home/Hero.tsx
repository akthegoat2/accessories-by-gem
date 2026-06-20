import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative bg-brand-black overflow-hidden min-h-[70vh] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/60" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1600')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4">
            {SITE_NAME}
          </h1>
          <p className="text-lg sm:text-xl text-brand-gold font-serif italic mb-2">{SITE_TAGLINE}</p>
          <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed max-w-lg">
            Discover curated luxury — premium watches, timeless jewelry, elegant bags, and exclusive accessories.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="inline-flex items-center px-8 py-3 bg-brand-gold text-black font-medium rounded-lg hover:bg-brand-gold-light transition-colors tracking-wide"
            >
              Shop Now
            </Link>
            <Link
              href="/categories/gift-ideas"
              className="inline-flex items-center px-8 py-3 border-2 border-brand-gold text-brand-gold font-medium rounded-lg hover:bg-brand-gold hover:text-black transition-colors tracking-wide"
            >
              Gift Ideas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
