export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function generateWhatsAppMessage(items: { name: string; quantity: number; price: number }[], total: number): string {
  const lines = ["*New Order - Accessories by Gem*", ""];
  items.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}`);
  });
  lines.push("", `*Total: ₦${total.toLocaleString()}*`);
  lines.push("", "---", "Thank you for shopping with us!");
  return encodeURIComponent(lines.join("\n"));
}
