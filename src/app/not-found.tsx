import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl font-serif font-bold text-brand-gold mb-4">404</h1>
      <h2 className="text-xl font-semibold text-brand-black mb-2">Page Not Found</h2>
      <p className="text-gray-500 mb-8">The page you are looking for does not exist or has been moved.</p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 bg-brand-gold text-black font-medium rounded-lg hover:bg-brand-gold-light transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
