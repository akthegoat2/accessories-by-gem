-- Accessories by Gem - Seed Data
-- Run this in your Supabase SQL Editor after the schema

-- Categories
INSERT INTO categories (name, slug, description, image) VALUES
('High Budget Watches', 'high-budget-watches', 'Premium timepieces for the discerning collector', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'),
('Luxury Male Watches', 'luxury-male-watches', 'Sophisticated watches crafted for men', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'),
('Minimalist Jewelry', 'minimalist-jewelry', 'Elegant simplicity for everyday luxury', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800'),
('Gift Ideas', 'gift-ideas', 'Thoughtful gifts that leave a lasting impression', 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=800'),
('Bags', 'bags', 'Timeless bags and accessories for every occasion', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800'),
('Classy Women Finds', 'classy-women-finds', 'Curated elegance for the modern woman', 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800'),
('Trendy Male Finds', 'trendy-male-finds', 'Contemporary style for the fashion-forward man', 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800')
ON CONFLICT (slug) DO NOTHING;

-- Single Products

-- Category A: High Budget Watches
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Royal Chronograph Elite', 'royal-chronograph-elite', 'A masterpiece of precision engineering with a genuine leather strap and sapphire crystal face.', 450000.00, id, ARRAY['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', 'https://images.unsplash.com/photo-1548171915-ee7c5a5e7b9a?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'high-budget-watches';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Prestige Gold Edition', 'prestige-gold-edition', '24k gold-plated timepiece with diamond-cut indices and automatic movement.', 890000.00, id, ARRAY['https://images.unsplash.com/photo-1548171915-ee7c5a5e7b9a?w=800', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'high-budget-watches';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Diamond Apex Collection', 'diamond-apex-collection', 'Limited edition with genuine diamond bezel and Swiss movement.', 1250000.00, id, ARRAY['https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'], 'single', 'out_of_stock'
FROM categories WHERE slug = 'high-budget-watches';

-- Category B: Luxury Male Watches
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Titanium Commander', 'titanium-commander', 'Lightweight titanium case with chronograph function and date display.', 320000.00, id, ARRAY['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', 'https://images.unsplash.com/photo-1548171915-ee7c5a5e7b9a?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'luxury-male-watches';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Carbon Fiber Sport', 'carbon-fiber-sport', 'Carbon fiber dial with silicone strap, water resistant to 100m.', 275000.00, id, ARRAY['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'], 'single', 'low_stock'
FROM categories WHERE slug = 'luxury-male-watches';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Classic Leather Automatic', 'classic-leather-automatic', 'Automatic movement with genuine crocodile leather strap.', 380000.00, id, ARRAY['https://images.unsplash.com/photo-1548171915-ee7c5a5e7b9a?w=800'], 'single', 'in_stock'
FROM categories WHERE slug = 'luxury-male-watches';

-- Category C: Minimalist Jewelry
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Gold Chain Tennis Bracelet', 'gold-chain-tennis-bracelet', 'Elegant 18k gold-plated tennis bracelet with cubic zirconia stones.', 185000.00, id, ARRAY['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800', 'https://images.unsplash.com/photo-1515562141589-8e227a79e5a0?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'minimalist-jewelry';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Pearl Drop Earrings', 'pearl-drop-earrings', 'Freshwater pearl drop earrings with sterling silver posts.', 95000.00, id, ARRAY['https://images.unsplash.com/photo-1515562141589-8e227a79e5a0?w=800'], 'single', 'in_stock'
FROM categories WHERE slug = 'minimalist-jewelry';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Layered Gold Necklace', 'layered-gold-necklace', 'Three-layer gold chain necklace, adjustable length.', 145000.00, id, ARRAY['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800'], 'single', 'low_stock'
FROM categories WHERE slug = 'minimalist-jewelry';

-- Category D: Gift Ideas
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Luxury Gift Hamper', 'luxury-gift-hamper', 'Curated gift set featuring a watch, bracelet, and cologne.', 250000.00, id, ARRAY['https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'gift-ideas';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Couples Watch Set', 'couples-watch-set', 'Matching his and hers watches in a premium gift box.', 420000.00, id, ARRAY['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800'], 'single', 'in_stock'
FROM categories WHERE slug = 'gift-ideas';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Personalized Cufflinks Set', 'personalized-cufflinks-set', 'Monogrammed gold cufflinks in a velvet presentation case.', 85000.00, id, ARRAY['https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800'], 'single', 'out_of_stock'
FROM categories WHERE slug = 'gift-ideas';

-- Category E: Bags
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Chic Leather Tote', 'chic-leather-tote', 'Genuine leather tote bag with gold hardware and interior zip pocket.', 310000.00, id, ARRAY['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800', 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'bags';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Mini Crossbody Bag', 'mini-crossbody-bag', 'Compact crossbody bag with adjustable strap and chain detail.', 195000.00, id, ARRAY['https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800'], 'single', 'in_stock'
FROM categories WHERE slug = 'bags';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Evening Clutch Gold', 'evening-clutch-gold', 'Gold metallic clutch with crystal embellishment, detachable chain.', 220000.00, id, ARRAY['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800'], 'single', 'low_stock'
FROM categories WHERE slug = 'bags';

-- Category F: Classy Women Finds
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Silk Scarf Collection', 'silk-scarf-collection', '100% silk scarf with hand-rolled edges and bespoke print.', 120000.00, id, ARRAY['https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'classy-women-finds';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Gold Hoop Earrings Large', 'gold-hoop-earrings-large', 'Statement gold hoops, 14k gold plated, 5cm diameter.', 78000.00, id, ARRAY['https://images.unsplash.com/photo-1515562141589-8e227a79e5a0?w=800'], 'single', 'in_stock'
FROM categories WHERE slug = 'classy-women-finds';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Leather Gloves Cashmere Lined', 'leather-gloves-cashmere-lined', 'Italian leather gloves with cashmere lining and gold button detail.', 165000.00, id, ARRAY['https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800'], 'single', 'out_of_stock'
FROM categories WHERE slug = 'classy-women-finds';

-- Category G: Trendy Male Finds
INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status, featured)
SELECT 'Urban Leather Backpack', 'urban-leather-backpack', 'Minimalist leather backpack with padded laptop compartment.', 280000.00, id, ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800'], 'single', 'in_stock', TRUE
FROM categories WHERE slug = 'trendy-male-finds';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Sunglasses Gold Frame', 'sunglasses-gold-frame', 'Gold-rimmed aviator sunglasses with UV400 protection.', 95000.00, id, ARRAY['https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800'], 'single', 'in_stock'
FROM categories WHERE slug = 'trendy-male-finds';

INSERT INTO products (name, slug, description, price, category_id, images, type, stock_status)
SELECT 'Italian Leather Belt', 'italian-leather-belt', 'Full-grain Italian leather belt with brushed gold buckle.', 110000.00, id, ARRAY['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'], 'single', 'low_stock'
FROM categories WHERE slug = 'trendy-male-finds';

-- Bundle Products

-- Bundle Mode 1: allowIndividualPurchase = TRUE
DO $$
DECLARE
  bundle_id UUID;
  cat_id UUID;
BEGIN
  SELECT id INTO cat_id FROM categories WHERE slug = 'luxury-male-watches';

  INSERT INTO products (name, slug, description, category_id, images, type, allow_individual_purchase, stock_status, featured)
  VALUES (
    'Gentleman''s Watch Bundle',
    'gentlemans-watch-bundle',
    'Complete your look with our curated watch bundle. Choose individual pieces or take the full set at a discount.',
    cat_id,
    ARRAY['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800', 'https://images.unsplash.com/photo-1548171915-ee7c5a5e7b9a?w=800'],
    'bundle',
    TRUE,
    'in_stock',
    TRUE
  )
  RETURNING id INTO bundle_id;

  INSERT INTO bundle_items (bundle_id, name, price, stock) VALUES
    (bundle_id, 'Classic Silver Dial Watch', 180000.00, 10),
    (bundle_id, 'Brown Leather Strap', 45000.00, 15),
    (bundle_id, 'Gold Cufflinks Set', 65000.00, 8),
    (bundle_id, 'Premium Watch Box', 35000.00, 20);

  -- Bundle Mode 2: allowIndividualPurchase = FALSE (set only)
  INSERT INTO products (name, slug, description, category_id, images, type, allow_individual_purchase, stock_status)
  VALUES (
    'Complete Jewelry Set',
    'complete-jewelry-set',
    'A complete jewelry collection: necklace, earrings, bracelet, and ring in matching gold finish. Purchase only available as full set.',
    cat_id,
    ARRAY['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800', 'https://images.unsplash.com/photo-1515562141589-8e227a79e5a0?w=800'],
    'bundle',
    FALSE,
    'in_stock'
  )
  RETURNING id INTO bundle_id;

  INSERT INTO bundle_items (bundle_id, name, price, stock) VALUES
    (bundle_id, 'Gold Chain Necklace', 120000.00, 5),
    (bundle_id, 'Matching Hoop Earrings', 65000.00, 5),
    (bundle_id, 'Gold Bangle Bracelet', 85000.00, 5),
    (bundle_id, 'Adjustable Gold Ring', 55000.00, 5);
END $$;

-- Reviews
INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Chioma O.', 5, 'Absolutely stunning watch! The quality exceeded my expectations. Will definitely be buying more.', TRUE
FROM products WHERE slug = 'royal-chronograph-elite';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Emeka O.', 5, 'Bought this as a gift and the recipient loved it. Great packaging too.', TRUE
FROM products WHERE slug = 'prestige-gold-edition';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Amara K.', 4, 'Beautiful bracelet, very elegant. Runs slightly small though.', TRUE
FROM products WHERE slug = 'gold-chain-tennis-bracelet';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Tunde B.', 5, 'The leather is premium quality. My new everyday bag.', TRUE
FROM products WHERE slug = 'chic-leather-tote';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Ngozi F.', 4, 'Lovely scarf, vibrant colors. Perfect for the season.', TRUE
FROM products WHERE slug = 'silk-scarf-collection';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Kunle A.', 5, 'This backpack is both stylish and functional. Highly recommend.', TRUE
FROM products WHERE slug = 'urban-leather-backpack';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'Zara M.', 3, 'Nice earrings but smaller than expected. Good quality though.', TRUE
FROM products WHERE slug = 'pearl-drop-earrings';

INSERT INTO reviews (product_id, customer_name, rating, comment, is_approved)
SELECT id, 'David I.', 5, 'The titanium watch is incredibly lightweight. Perfect for daily wear.', TRUE
FROM products WHERE slug = 'titanium-commander';
