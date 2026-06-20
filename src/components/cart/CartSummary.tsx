"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatPrice, generateWhatsAppMessage } from "@/lib/utils";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import type { CartItem } from "@/types";

interface CartSummaryProps {
  items: CartItem[];
  total: number;
}

export function CartSummary({ items, total }: CartSummaryProps) {
  const handleWhatsAppCheckout = () => {
    const message = generateWhatsAppMessage(
      items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
      total
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="bg-gray-50 rounded-xl p-5 sm:p-6 sticky top-24">
      <h3 className="text-lg font-semibold text-brand-black mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span className="text-gray-600 truncate max-w-[200px]">
              {item.name} x{item.quantity}
            </span>
            <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-base font-semibold text-brand-black">Total</span>
          <span className="text-xl font-bold text-brand-black">{formatPrice(total)}</span>
        </div>
      </div>

      <Button onClick={handleWhatsAppCheckout} className="w-full" size="lg">
        <MessageCircle className="w-5 h-5 mr-2" />
        Checkout via WhatsApp
      </Button>

      <p className="text-xs text-gray-400 text-center mt-3">
        You will be redirected to WhatsApp to complete your order.
      </p>
    </div>
  );
}
