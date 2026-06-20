export const SITE_NAME = "Accessories by Gem";
export const SITE_TAGLINE = "Think accessories think Oyin.";
export const SITE_DESCRIPTION = "Luxury fashion accessories for the discerning individual. Premium watches, jewelry, bags and more.";
export const OWNER_NAME = "Oyinsfashionemporium";

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2349045928693";

export const CATEGORIES = [
  { slug: "high-budget-watches", name: "High Budget Watches", description: "Premium timepieces for the discerning collector" },
  { slug: "luxury-male-watches", name: "Luxury Male Watches", description: "Sophisticated watches crafted for men" },
  { slug: "minimalist-jewelry", name: "Minimalist Jewelry", description: "Elegant simplicity for everyday luxury" },
  { slug: "gift-ideas", name: "Gift Ideas", description: "Thoughtful gifts that leave a lasting impression" },
  { slug: "bags", name: "Bags", description: "Timeless bags and accessories for every occasion" },
  { slug: "classy-women-finds", name: "Classy Women Finds", description: "Curated elegance for the modern woman" },
  { slug: "trendy-male-finds", name: "Trendy Male Finds", description: "Contemporary style for the fashion-forward man" },
];

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/oyinsfashionemporium",
  tiktok: "https://www.tiktok.com/@oyinsfashionemporium",
  snapchat: "https://snapchat.com/t/HDVlr2VM",
};

export const STOCK_STATUS_LABELS: Record<string, string> = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
};

export const STOCK_STATUS_COLORS: Record<string, string> = {
  in_stock: "text-green-600 bg-green-50",
  low_stock: "text-yellow-600 bg-yellow-50",
  out_of_stock: "text-red-600 bg-red-100",
};
