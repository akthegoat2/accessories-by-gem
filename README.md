# Accessories by Gem

Luxury fashion accessories e-commerce website.

**Motto:** Think accessories think Oyin.

**Brand Owner:** Oyinsfashionemporium

## Tech Stack

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Hosting:** Vercel (Free Plan)
- **Payments:** WhatsApp-based checkout (no payment gateway)

## Features

### Customer
- Homepage with featured products and categories
- Product catalog with search
- Category filtering
- Product detail pages with images
- Shopping cart (localStorage)
- Wishlist (localStorage)
- Product reviews and ratings
- WhatsApp checkout
- Out of stock / item request form
- Responsive mobile-first design

### Admin
- Secure login with Supabase Auth
- Dashboard with store statistics
- Product management (add, edit, delete, search)
- Bundle products with two modes (individual purchase allowed/not allowed)
- Category management
- Order management with status updates
- Review moderation (approve/reject)
- Inventory management

## Getting Started

### Prerequisites

- Node.js 18+
- A Supabase account (free tier)
- A Vercel account (free tier)
- A GitHub account (free)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd accessories-by-gem
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and sign up for free
2. Create a new project
3. Once created, go to **SQL Editor** and run the contents of `supabase/schema.sql`
4. Then run `supabase/seed.sql` to populate sample data
5. Go to **Project Settings > API** and copy your:
   - `Project URL`
   - `anon public key`
   - `service_role key` (keep this secret!)
6. Go to **Authentication > Providers** and enable **Email/Password** sign-in
7. Go to **Authentication > Settings** and configure your Site URL (add `http://localhost:3000` for local dev)
8. Create an admin user in **Authentication > Users** (or use the Supabase dashboard)

### 4. Set up Storage

1. Go to **Storage** in Supabase dashboard
2. Create a bucket called `product-images` and set it to public
3. Add a policy to allow public reads

### 5. Environment Variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Fill in the values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=2349045928693
```

### 6. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000`

### 7. Access Admin Panel

Go to `http://localhost:3000/admin/login`

Log in with the admin email/password you created in Supabase.

## Deployment to Vercel (Free)

### One-Click Deployment

1. Push your code to a **GitHub repository**
2. Go to [vercel.com](https://vercel.com) and sign up with GitHub
3. Click **Add New > Project**
4. Import your GitHub repository
5. Under **Environment Variables**, add all variables from `.env.local`
6. Click **Deploy**

### Post-Deployment

1. In Supabase, go to **Authentication > Settings** and add your Vercel domain to the allowed Site URLs
2. Update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables to your production URL

## Product Types

### Single Products
- Individual pricing and stock tracking
- Direct add to cart

### Bundle Products

**Mode 1** (`allowIndividualPurchase = true`):
- Admin sets price for each item in the bundle
- Customers can buy individual items, multiple items, or the entire set
- "Buy Full Set" and "Add Selected" options shown

**Mode 2** (`allowIndividualPurchase = false`):
- Only the complete set can be purchased
- "Buy Full Set" is the only option

## Categories

| Slug | Name |
|------|------|
| `high-budget-watches` | A — High Budget Watches |
| `luxury-male-watches` | B — Luxury Male Watches |
| `minimalist-jewelry` | C — Minimalist Jewelry |
| `gift-ideas` | D — Gift Ideas |
| `bags` | E — Bags |
| `classy-women-finds` | F — Classy Women Finds |
| `trendy-male-finds` | G — Trendy Male Finds |

## WhatsApp Checkout Flow

1. Customer adds items to cart
2. On cart page, clicks "Checkout via WhatsApp"
3. A pre-formatted message is generated with all items and total
4. Opens WhatsApp with the business number
5. Admin receives order and confirms manually
6. Admin can create order records in the admin panel

## Brand Colors

- **Black:** `#0A0A0A`
- **Gold:** `#C9A84C`
- **Blush Pink:** `#E8B4B8`

## Social Links

- Instagram: https://www.instagram.com/oyinsfashionemporium
- TikTok: https://www.tiktok.com/@oyinsfashionemporium
- Snapchat: https://snapchat.com/t/HDVlr2VM
- WhatsApp: +2349045928693

## Cost Breakdown

| Service | Plan | Cost |
|---------|------|------|
| Vercel | Free (Hobby) | ₦0 |
| Supabase | Free Tier | ₦0 |
| GitHub | Free | ₦0 |
| Domain | Use Vercel subdomain or free .tk/.ml domains | ₦0 |
| Dependencies | All open source (MIT) | ₦0 |

## Lighthouse Optimization Tips

1. Add proper OG images for social sharing
2. Optimize images with Next.js `<Image>` component (already configured)
3. Enable Vercel Analytics for performance monitoring
4. Use proper heading hierarchy (already implemented)
5. Add structured data (JSON-LD) for products

## License

MIT
