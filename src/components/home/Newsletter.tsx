import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export function Newsletter() {
  return (
    <section className="py-16 lg:py-20 bg-brand-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-3">
          Stay in the Luxurious Loop
        </h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto">
          Follow us on social media for new arrivals, exclusive offers, and style inspiration.
        </p>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-3 bg-brand-gold text-black font-medium rounded-lg hover:bg-brand-gold-light transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Order on WhatsApp
        </a>

        <div className="mt-6 flex items-center justify-center gap-6 text-sm">
          <a href="https://www.instagram.com/oyinsfashionemporium" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-gold transition-colors">
            Instagram
          </a>
          <a href="https://www.tiktok.com/@oyinsfashionemporium" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-gold transition-colors">
            TikTok
          </a>
          <a href="https://snapchat.com/t/HDVlr2VM" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-gold transition-colors">
            Snapchat
          </a>
        </div>
      </div>
    </section>
  );
}
