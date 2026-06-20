import Link from "next/link";
import { Instagram, Music, MessageCircle } from "lucide-react";
import { SITE_NAME, SITE_TAGLINE, SOCIAL_LINKS, CATEGORIES } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <img
              src="https://wdigksuevrgyyytgluon.supabase.co/storage/v1/object/public/product-images/WhatsApp%20Image%202026-06-18%20at%209.05.40%20AM.jpeg"
              alt={SITE_NAME}
              className="h-10 w-auto mb-3 brightness-0 invert"
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-4">{SITE_TAGLINE}</p>
            <div className="flex items-center gap-3">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-brand-gold/20 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-brand-gold/20 transition-colors">
                <Music className="w-4 h-4" />
              </a>
              <a href={SOCIAL_LINKS.snapchat} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-brand-gold/20 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-gold uppercase tracking-wider mb-4">Categories</h4>
            <ul className="space-y-2.5">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/categories/${cat.slug}`} className="text-sm text-gray-400 hover:text-brand-gold transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-gold uppercase tracking-wider mb-4">More</h4>
            <ul className="space-y-2.5">
              {CATEGORIES.slice(4).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/categories/${cat.slug}`} className="text-sm text-gray-400 hover:text-brand-gold transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-sm text-gray-400 hover:text-brand-gold transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/request-item" className="text-sm text-gray-400 hover:text-brand-gold transition-colors">
                  Request an Item
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-brand-gold uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2349045928693"}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-brand-gold transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order via WhatsApp
                </a>
              </li>
              <li className="text-sm text-gray-400">
                <span className="block">Oyinsfashionemporium</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} {SITE_NAME}. All rights reserved. | {SITE_TAGLINE}
          </p>
        </div>
      </div>
    </footer>
  );
}
