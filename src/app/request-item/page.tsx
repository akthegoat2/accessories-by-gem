"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { supabase } from "@/lib/supabase";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export default function RequestItemPage() {
  const [name, setName] = useState("");
  const [itemName, setItemName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("stock_requests").insert({
      product_name: itemName.trim(),
      customer_name: name.trim(),
      customer_email: email.trim() || null,
      customer_phone: phone.trim() || null,
    });

    if (!error) {
      setSubmitted(true);
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">&#10003;</div>
        <h1 className="text-2xl font-serif font-bold text-brand-black mb-2">Request Submitted!</h1>
        <p className="text-gray-500 mb-6">
          We have received your request. We will notify you when the item is available.
        </p>
        <Button onClick={() => (window.location.href = "/products")}>Continue Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
      <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black mb-2">Request an Item</h1>
      <p className="text-gray-500 mb-8">
        Looking for something specific? Let us know and we will try to source it for you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="Item You Are Looking For" value={itemName} onChange={(e) => setItemName(e.target.value)} required placeholder="e.g., Gold Rolex Datejust" />
        <Input label="Email (optional)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Phone (optional)" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />

        <Button type="submit" loading={loading} className="w-full">Submit Request</Button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-100">
        <p className="text-sm text-gray-500 mb-3">Or send us a message directly:</p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-brand-gold hover:text-brand-gold-dark"
        >
          Chat on WhatsApp &rarr;
        </a>
      </div>
    </div>
  );
}
