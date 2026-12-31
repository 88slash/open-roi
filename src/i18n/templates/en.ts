import type { TemplateDictionary } from '../types'

const templates: TemplateDictionary = {
  'community-coffee': {
    name: 'Neighborhood Specialty Coffee Shop',
    tagline: '350–550 sq ft corner café serving dine-in regulars & delivery apps',
    unitLabel: 'cup',
    keywords: ['coffee', 'cafe', 'latte', 'espresso', 'retail', 'beverage', 'brick-and-mortar'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~39% build-out & furniture, ~33% espresso machine/grinders/cold gear, ~28% lease deposit & opening beans/milk',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~46% rent, ~42% 1–2 baristas, ~12% utilities, HOA & consumables',
    priceLabel: 'Average Price per Cup',
    priceHint: 'Blended net ticket customers actually pay per drink',
    variableLabel: 'Direct Cost per Cup',
    variableHint: 'Beans, milk/oat milk, cup, lid, sleeve & bag—typically 20%–30% of cup price',
    volumeLabel: 'Monthly Cups Sold',
    volumeHint: '~105 cups/day ≈ 3,200 cups/mo; morning commuter rush drives volume',
    typicalPaybackHint: 'Industry avg: 8–14 mo',
    entrepreneurTip:
      'Keep rent under 18% of projected revenue. Delivery app commissions eat margin—push 60%+ of orders to walk-in and loyalty-app repeats.',
    customItems: {
      'coffee-pastry': {
        name: 'Pastries & retail coffee bags add-on',
        note: 'Pair croissants or bagels to lift ticket size and gross margin',
      },
      'coffee-meituan': {
        name: 'Delivery app promos & sponsored placement',
        note: 'Enable if DoorDash / Uber Eats exceeds 50% of orders',
      },
    },
  },
  'milk-tea-shop': {
    name: 'Boba / Bubble Tea Franchise',
    tagline: 'High-turnover mall or campus drink bar (220–380 sq ft)',
    unitLabel: 'cup',
    keywords: ['boba', 'bubble tea', 'milk tea', 'franchise', 'drink', 'mall', 'food'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~28% franchise fee & deposit, ~50% build-out & bar equipment, ~22% lease deposit & opening stock',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~47% high-traffic rent, ~42% 3 bar staff, ~11% utilities & cold chain',
    priceLabel: 'Average Price per Cup',
    priceHint: 'Blended customer ticket per drink sold',
    variableLabel: 'Direct Cost per Cup',
    variableHint: 'HQ-supplied tea leaves, dairy, toppings & packaging—typically 32%–38% of price',
    volumeLabel: 'Monthly Cups Sold',
    volumeHint: '~220 cups/day ≈ 6,600 cups/mo',
    typicalPaybackHint: 'Industry avg: 10–18 mo',
    entrepreneurTip:
      'Classic franchise trap: booming grand-opening demand for 90 days, then a steep Month-4 drop. Always stress-test your Bear Case for slow seasons.',
    customItems: {
      'tea-royalty': {
        name: 'Franchise royalty / marketing fund fee',
        note: 'Many chains charge 1%–3% (sometimes more) of gross sales',
      },
    },
  },
  'light-food-delivery': {
    name: 'Ghost-Kitchen Salad & Meal Prep',
    tagline: 'Low-rent delivery-only kitchen targeting weekday office lunches',
    unitLabel: 'bowl',
    keywords: ['ghost kitchen', 'delivery', 'salad', 'meal prep', 'doordash', 'uber eats', 'food'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~38% kitchen build-out, ~34% prep fridges & combi oven, ~28% permits, deposit & opening ingredients',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~38% ghost-kitchen rent, ~52% 2 prep staff, ~10% utilities',
    priceLabel: 'Average Price per Bowl',
    priceHint: 'Net average price paid per meal bowl',
    variableLabel: 'Direct Cost per Bowl',
    variableHint: 'Protein, greens, dressing & compostable bowl/bag—keep near 30%–35% of price',
    volumeLabel: 'Monthly Bowls Sold',
    volumeHint: '~70 bowls/day ≈ 2,100 bowls/mo (70% weekday lunch rush)',
    typicalPaybackHint: 'Industry avg: 4–8 mo',
    entrepreneurTip:
      'DoorDash / Uber Eats fees, promos & ads often take 25%–30% combined. Hold food + packaging cost strictly below 35% to protect profit.',
  },
  'private-bakery': {
    name: 'Studio Bakery & Custom Cakes',
    tagline: 'Pre-order cake studio via Instagram/local pickup with zero spoilage',
    unitLabel: 'order',
    keywords: ['bakery', 'cake', 'dessert', 'pastry', 'cottage food', 'instagram', 'studio'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~60% commercial ovens, mixers & cold storage, ~27% studio setup & deposit, ~13% pans & starter ingredients',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~49% studio rent, ~39% 1 part-time assistant, ~12% utilities',
    priceLabel: 'Average Price per Order',
    priceHint: 'Average price paid per custom cake or box',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Heavy cream, butter, fruit, gift box, ribbon & courier subsidy',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~5 custom orders/day ≈ 155 orders/mo',
    typicalPaybackHint: 'Industry avg: 5–9 mo',
    entrepreneurTip:
      'Custom baking boasts rich margins but hits a solo-baker labor ceiling fast. Set a realistic monthly capacity cap in Advanced Settings.',
  },
  'craft-bistro': {
    name: 'Craft Taproom / Neighborhood Bistro',
    tagline: 'Evening hangout with high-margin craft pours & shareable plates',
    unitLabel: 'guest',
    keywords: ['bar', 'taproom', 'bistro', 'craft beer', 'nightlife', 'restaurant', 'hospitality'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~58% interior, bar & lighting, ~18% tap lines & cold room, ~24% lease deposit & opening kegs/liquor',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~43% rent, ~45% bartender/kitchen crew, ~12% utilities & live events',
    priceLabel: 'Average Check per Guest',
    priceHint: 'Average spend per seated guest',
    variableLabel: 'COGS per Guest',
    variableHint: 'Draft beer, spirits, small-plate ingredients & pour waste (~28%–32% of check)',
    volumeLabel: 'Monthly Guests',
    volumeHint: '~35 guests/day (including packed weekends) ≈ 1,050 guests/mo',
    typicalPaybackHint: 'Industry avg: 10–16 mo',
    entrepreneurTip:
      'Taprooms sit quiet Mon–Wed and overflow Fri–Sat. Regulars, trivia nights, and community events lift midweek occupancy and slash payback time.',
  },
  'noodle-fast-food': {
    name: 'Fast-Casual Ramen / Noodle Shop',
    tagline: 'High-repeat comfort food built on lunch & dinner table turns',
    unitLabel: 'bowl',
    keywords: ['ramen', 'noodles', 'fast casual', 'restaurant', 'diner', 'food', 'lunch'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~45% build-out & hood ventilation, ~23% kitchen gear & seating, ~32% deposit, key money & opening food',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~44% street-level rent, ~47% 3 kitchen/floor staff, ~9% gas & utilities',
    priceLabel: 'Average Price per Bowl',
    priceHint: 'Average customer ticket per bowl ordered',
    variableLabel: 'Direct Cost per Bowl',
    variableHint: 'Protein, toppings, broth, noodles & produce (~35% of bowl price)',
    volumeLabel: 'Monthly Bowls Sold',
    volumeHint: '~120 bowls/day ≈ 3,600 bowls/mo',
    typicalPaybackHint: 'Industry avg: 7–12 mo',
    entrepreneurTip:
      'Restaurants are cash-flow businesses that demand relentless hours—always include your own market-rate owner salary in fixed costs for an honest ROI.',
  },
  'douyin-live-ecom': {
    name: 'TikTok Shop Live Commerce',
    tagline: 'Paid Spark/live traffic blended with organic short-form video',
    unitLabel: 'order',
    keywords: ['tiktok shop', 'live shopping', 'ecommerce', 'paid ads', 'short video', 'creator'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~28% studio lights, camera & backdrop, ~72% platform deposit & opening inventory',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~79% host/producer/media-buyer base pay, ~21% studio & fiber',
    priceLabel: 'Average Order Value',
    priceHint: 'Net average price paid per shipped order',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Wholesale COGS + shipping + return-insurance/packaging (returns still burn shipping)',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~93 orders/day ≈ 2,800 orders/mo',
    typicalPaybackHint: 'Industry avg: 3–7 mo',
    entrepreneurTip:
      'Two profit killers dominate live commerce: return rate and paid ad spend share. Standard SKUs usually need 3.5x+ ROAS just to net healthy cash.',
    customItems: {
      'dy-commission': {
        name: 'Host / affiliate sales commission',
        note: 'Typical host or creator cut is 2%–5% (up to 15% for affiliates) of net GMV',
      },
    },
  },
  'xhs-buyer-brand': {
    name: 'Instagram / Pinterest Boutique Brand',
    tagline: 'Aesthetic editorial content + paid seeding for higher-margin niches',
    unitLabel: 'order',
    keywords: ['instagram', 'pinterest', 'boutique', 'jewelry', 'apparel', 'home decor', 'ecommerce'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~64% sampling & first stock batch, ~18% photography props, ~18% store setup & deposits',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Small studio share + part-time support/editor + SaaS stack',
    priceLabel: 'Average Order Value',
    priceHint: 'Average net ticket per order',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Sourced goods + branded unboxing + carrier shipping (~25%–35% of AOV)',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~16 orders/day ≈ 480 orders/mo',
    typicalPaybackHint: 'Industry avg: 3–6 mo',
    entrepreneurTip:
      'Social-first buyers pay for taste and trust. Hold gross margin above 65% with mid-to-premium pricing—even 15 orders/day can deliver strong profit.',
  },
  'pdd-taobao-store': {
    name: 'Amazon / Marketplace Volume Store',
    tagline: 'Factory-direct commodity SKUs driven by velocity & sponsored ads',
    unitLabel: 'order',
    keywords: ['amazon', 'marketplace', 'ebay', 'walmart', 'temu', 'wholesale', 'ecommerce'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~75% initial inventory & restock buffer, ~25% listing photography & account setup',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Warehouse/packing corner + 1 customer support & ops assistant',
    priceLabel: 'Average Order Value',
    priceHint: 'Average customer spend per order',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Factory COGS + carrier label + return allowance (~45%–55% of price)',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~115 orders/day ≈ 3,500 orders/mo',
    typicalPaybackHint: 'Industry avg: 3–6 mo',
    entrepreneurTip:
      'Marketplace retail is won on net margin × inventory turns. Never chase top-line GMV—a 5%–8% price cut can wipe out your entire net profit.',
  },
  'crossborder-amazon': {
    name: 'Amazon FBA / TikTok Shop Cross-Border',
    tagline: 'USD/GBP pricing power backed by ocean-freight FBA inventory cycles',
    unitLabel: 'order',
    keywords: ['amazon fba', 'cross-border', 'tiktok shop', 'import', 'private label', 'ecommerce'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~68% first factory batch + ocean freight to FBA, ~18% trademark/photos/compliance, ~14% restock reserve',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Ops payroll + keyword/ERP SaaS tools + monthly storage fees',
    priceLabel: 'Average Order Value',
    priceHint: 'Average net price sold per order',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Landed COGS + inbound freight + FBA pick-and-pack (~30%–40% of price)',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~28 orders/day ≈ 850 orders/mo',
    typicalPaybackHint: 'Industry avg: 6–12 mo',
    entrepreneurTip:
      'FBA brands often look profitable on paper while cash stays locked in sea freight and restocks. Always size your peak working capital generously.',
  },
  'dtc-shopify': {
    name: 'Shopify DTC Brand',
    tagline: 'Meta/Google paid acquisition paired with Klaviyo email retention',
    unitLabel: 'order',
    keywords: ['shopify', 'dtc', 'meta ads', 'google ads', 'klaviyo', 'ecommerce', 'brand'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~33% brand identity & shoot, ~50% opening inventory, ~17% initial ad creative testing',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Shopify/Klaviyo/apps + creative editing & store ops',
    priceLabel: 'Average Order Value',
    priceHint: 'Average net checkout value per order',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Product COGS + direct parcel shipping + branded insert',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~14 orders/day ≈ 420 orders/mo',
    typicalPaybackHint: 'Industry avg: 5–10 mo',
    entrepreneurTip:
      'First orders often barely cover Meta/Google CPA. Real DTC profit comes from repeat purchases via email/SMS driving blended marketing % down.',
  },
  'private-group-buying': {
    name: 'Local Farm-Box / Community Group Buy',
    tagline: 'Pre-order drops via WhatsApp/local list—collect cash before sourcing',
    unitLabel: 'order',
    keywords: ['group buy', 'produce', 'farm box', 'whatsapp', 'local', 'community', 'pre-order'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~42% cooler & pickup cart, ~58% tasting samples & neighborhood promo flyers',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Small pickup hub/storage, local fuel & ordering app fee',
    priceLabel: 'Average Order Value',
    priceHint: 'Average box or bundle price per household',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Wholesale/farm-direct goods + spoilage refund reserve (~60%–70% of price)',
    volumeLabel: 'Monthly Orders',
    volumeHint: '~20+ orders/day ≈ 650 orders/mo',
    typicalPaybackHint: 'Industry avg: 1–3 mo',
    entrepreneurTip:
      'Trust and instant replacement on bruised produce are your moat. Once word of mouth kicks in, ad spend approaches zero and cash flow shines.',
  },
  'ai-wrapper-saas': {
    name: 'AI Tool / Agent Subscription SaaS',
    tagline: 'Indie or lean-team AI app with recurring billing & LLM token COGS',
    unitLabel: 'user',
    keywords: ['ai', 'saas', 'agent', 'indie hacker', 'subscription', 'llm', 'software', 'startup'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Domain, brand design, LLC setup & launch promo assets (excludes founder sweat equity)',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Cloud hosting, database, observability & developer SaaS subscriptions',
    priceLabel: 'Monthly Price (ARPU)',
    priceHint: 'Average monthly fee paid per active subscriber',
    variableLabel: 'Monthly AI / API Cost per User',
    variableHint: 'LLM tokens, image/voice inference per active user (~5%–15% of ARPU)',
    volumeLabel: 'New Paid Users per Month',
    volumeHint: '95 new paid subscribers/mo after launch (retained users compound MRR)',
    typicalPaybackHint: 'Industry avg: 2–6 mo',
    entrepreneurTip:
      'Watch out for power users burning uncapped API tokens and >12% monthly churn after novelty fades. Tier pricing by usage credits early.',
    customItems: {
      'ai-annual-pack': {
        name: 'Credit top-ups & team add-on revenue',
        note: 'Extra usage packs bought by heavy or business users',
      },
    },
  },
  'b2b-vertical-saas': {
    name: 'B2B Vertical SaaS',
    tagline: 'Workflow software for SMBs—high ACV, low churn, compounding MRR',
    unitLabel: 'account',
    keywords: ['b2b', 'saas', 'vertical', 'erp', 'crm', 'software', 'enterprise', 'mrr'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      '3–4 months of MVP engineering payroll, legal compliance & initial design',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Core engineering, product & customer-success salaries plus base cloud infra',
    priceLabel: 'Monthly Price per Account',
    priceHint: 'Average monthly recurring revenue per customer account',
    variableLabel: 'Cloud & Support Cost per Account',
    variableHint: 'Dedicated storage, bandwidth & onboarding/support share per client',
    volumeLabel: 'New Paid Accounts per Month',
    volumeHint: '26 new SMB logos/mo (~96.5% monthly logo retention)',
    typicalPaybackHint: 'Industry avg: 12–18 mo',
    entrepreneurTip:
      'B2B SaaS burns cash upfront, yet holding monthly churn under 3% with LTV/CAC > 3.0x unlocks exponential Year-2 profitability.',
  },
  'indie-ios-app': {
    name: 'Indie Paid App (iOS / macOS)',
    tagline: 'Solo full-stack app under Apple Small Business 15% commission',
    unitLabel: 'subscriber',
    keywords: ['ios', 'macos', 'app store', 'indie', 'mobile app', 'swift', 'subscription'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Apple Developer program, design kit, ASO screenshot testing & launch promo',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Supabase / Cloudflare / RevenueCat & test device amortization',
    priceLabel: 'Blended Monthly Price',
    priceHint: 'Effective monthly price (including annualized plans)',
    variableLabel: 'Sync / Push Cost per User',
    variableHint: 'Utility apps enjoy tiny marginal cost—typically under 3% of ARPU',
    volumeLabel: 'New Paid Subscribers / Mo',
    volumeHint: '260 new subs/mo driven by ASO & organic social content',
    typicalPaybackHint: 'Industry avg: 1–4 mo',
    entrepreneurTip:
      'Apply for Apple’s 15% Small Business rate (down from 30%). Annual plans pull cash forward, just budget ~3% for App Store refunds.',
  },
  'browser-extension': {
    name: 'Chrome Extension / Micro-SaaS',
    tagline: 'Organic Chrome Web Store search traffic with solo high-margin economics',
    unitLabel: 'member',
    keywords: ['chrome', 'extension', 'browser', 'micro-saas', 'productivity', 'indie'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Domain, landing-page template & Stripe / Lemon Squeezy onboarding',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Lightweight API server & transactional email service',
    priceLabel: 'Monthly Subscription Price',
    priceHint: 'Monthly fee paid by each Pro member',
    variableLabel: 'Monthly Cost per Member',
    variableHint: 'Server, API & minimal support cost per active member',
    volumeLabel: 'New Paid Members / Mo',
    volumeHint: '110 new Pro upgrades/mo from organic store installs',
    typicalPaybackHint: 'Industry avg: 1–3 mo',
    entrepreneurTip:
      'Solve one painful daily annoyance cleanly. Keeping free-tier ratings above 4.8 stars turns store search into near-zero-CAC distribution.',
  },
  'wechat-miniprogram': {
    name: 'Web Utility / Mobile Mini-App',
    tagline: 'Viral shareable tool monetized with rewarded ads + Pro unlocks',
    unitLabel: 'order',
    keywords: ['mini-app', 'web app', 'utility', 'ads', 'freemium', 'tool', 'indie'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'App verification, UI polish & initial creator/community seeding',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Serverless hosting, object storage & CDN bandwidth',
    priceLabel: 'Average Price per Purchase',
    priceHint: 'Average price for one-time Pro packs or ad-free unlocks',
    variableLabel: 'Direct Cost per Purchase',
    variableHint: 'Processing, bandwidth or marginal API fulfillment cost',
    volumeLabel: 'Monthly Purchases',
    volumeHint: '450 ad-free or Pro pack purchases/mo',
    typicalPaybackHint: 'Industry avg: 2–4 mo',
    entrepreneurTip:
      'Where mobile store fees restrict virtual purchases, pair rewarded video ads for free users with web-side Pro upgrades to lift ARPU.',
    customItems: {
      'mp-ad-rev': {
        name: 'Rewarded video ad revenue',
        note: 'Steady cash flow generated by non-paying free users',
      },
    },
  },
  'digital-templates-store': {
    name: 'Digital Templates / UI Kits / E-Books',
    tagline: 'Build once, sell infinitely on Gumroad, Lemon Squeezy or Notion',
    unitLabel: 'copy',
    keywords: ['templates', 'notion', 'ui kit', 'gumroad', 'ebook', 'digital product', 'figma'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Domain, storefront page, walkthrough video & launch marketing',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Static hosting, checkout tool & email list software',
    priceLabel: 'Average Price per Copy',
    priceHint: 'Net average price paid per download/license',
    variableLabel: 'Direct Cost per Copy',
    variableHint: 'Near-zero marginal cost—mostly light Q&A support & bandwidth',
    volumeLabel: 'Monthly Copies Sold',
    volumeHint: '~3 organic sales/day ≈ 90 copies/mo',
    typicalPaybackHint: 'Industry avg: <1 mo',
    entrepreneurTip:
      'Digital buyers equate low prices with low quality. Invest heavily in an interactive live preview—your demo directly drives conversion rate.',
  },
  'xhs-kol-creator': {
    name: 'Instagram / TikTok Niche Creator',
    tagline: 'Own a vertical (tech, home, beauty, career) & sell brand deals',
    unitLabel: 'deal',
    keywords: ['creator', 'influencer', 'instagram', 'tiktok', 'ugc', 'sponsorship', 'brand deal'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~83% camera/lighting/mic kit, ~17% initial boosted posts to test hooks',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Editing apps, research tools & routine prop/sample purchases',
    priceLabel: 'Average Rate per Deal',
    priceHint: 'Average gross fee per sponsored post or reel',
    variableLabel: 'Props / Edit Outsource per Deal',
    variableHint: 'Per-deliverable freelance editing, props or licensing cost',
    volumeLabel: 'Monthly Brand Deals',
    volumeHint: '8 sponsored deals/mo after a 3–4 month audience ramp (~10% agency/platform fee)',
    typicalPaybackHint: 'Industry avg: 3–5 mo',
    entrepreneurTip:
      'Expect almost zero deals in Months 1–3, and resist low-fit promos that tank audience trust. Keep sponsored posts under 30% of your feed.',
  },
  'bilibili-youtube-creator': {
    name: 'YouTube Long-Form Channel',
    tagline: 'Deep-dive video library pairing AdSense with sponsor integrations',
    unitLabel: 'sponsor',
    keywords: ['youtube', 'video', 'creator', 'adsense', 'sponsorship', 'media', 'channel'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Mirrorless camera, prime lens, studio mic, editing PC & set dressing',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Studio share, part-time editor & licensed music/stock library',
    priceLabel: 'Average Sponsorship Rate',
    priceHint: 'Gross fee per mid-roll or dedicated brand integration',
    variableLabel: 'Editing / Gear Sample Cost',
    variableHint: 'Freelance editing, thumbnails & review product costs per video',
    volumeLabel: 'Monthly Sponsored Videos',
    volumeHint: '6–8 uploads/mo with 4 carrying paid sponsor reads',
    typicalPaybackHint: 'Industry avg: 5–9 mo',
    entrepreneurTip:
      'Evergreen YouTube videos compound AdSense long after upload—high-RPM English tech/finance niches earn 5x–10x more per 1,000 views.',
    customItems: {
      'yt-adsense': {
        name: 'AdSense / Partner Program revenue',
        note: 'Long-tail ad revenue kicking in steadily around Month 4',
      },
    },
  },
  'knowledge-ip-short-video': {
    name: 'Short-Form Creator Funnel (Reels / Shorts)',
    tagline: 'Talking-head authority clips converting leads into high-ticket offers',
    unitLabel: 'sale',
    keywords: ['reels', 'shorts', 'tiktok', 'personal brand', 'funnel', 'high ticket', 'creator'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~40% teleprompter/lights/mic, ~60% course recording & CRM/funnel software',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~81% video editor & funnel assistant, ~19% ad-boost testing',
    priceLabel: 'Average Offer Price',
    priceHint: 'Average net ticket paid per high-ticket product or program',
    variableLabel: 'Direct Cost per Sale',
    variableHint: 'Onboarding, materials or fulfillment cost per buyer',
    volumeLabel: 'Monthly Sales',
    volumeHint: '60 high-ticket sales/mo via DMs, email list & live webinars',
    typicalPaybackHint: 'Industry avg: 2–4 mo',
    entrepreneurTip:
      'Vanity views pay nothing—10k niche buyers beat 500k casual viewers. Track qualified leads per video and DM/email close rate religiously.',
  },
  'paid-community-newsletter': {
    name: 'Paid Newsletter / Substack / Patreon',
    tagline: 'High-retention niche insights & community driving annual renewals',
    unitLabel: 'member',
    keywords: ['substack', 'patreon', 'skool', 'newsletter', 'community', 'membership', 'subscription'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Research archive setup, visual branding & launch giveaways/promos',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Data subscriptions, publishing stack & part-time community moderation',
    priceLabel: 'Effective Monthly Dues',
    priceHint: 'Monthly price per member (e.g., annual tier divided by 12)',
    variableLabel: 'Per-Member Cost',
    variableHint: 'Email/platform delivery & light member support cost',
    volumeLabel: 'New Paid Members / Mo',
    volumeHint: '120 new paid subscribers/mo converted from free content',
    typicalPaybackHint: 'Industry avg: 1–2 mo',
    entrepreneurTip:
      'The real game is Year-2 renewal rate. Consistent, hard-to-find insights and peer access beat one-off viral launches every time.',
  },
  'podcast-sponsor': {
    name: 'Podcast & Host-Read Sponsorships',
    tagline: 'High-trust, high-income listener base monetized via brand reads',
    unitLabel: 'episode',
    keywords: ['podcast', 'spotify', 'apple podcasts', 'audio', 'sponsorship', 'host read'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Dual broadcast mics, USB audio interface, boom arms & room acoustic panels',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Outsourced audio editing, hosting platform & episode cover art',
    priceLabel: 'Average Rate per Sponsored Ep',
    priceHint: 'Gross fee charged per sponsored episode or bundle',
    variableLabel: 'Edit & Guest Costs per Ep',
    variableHint: 'Audio polish, show notes & guest travel/production costs',
    volumeLabel: 'Sponsored Episodes / Mo',
    volumeHint: '2–3 sponsored episodes/mo after a 6-month audience build',
    typicalPaybackHint: 'Industry avg: 7–11 mo',
    entrepreneurTip:
      'Podcasts ramp slowly but build fierce listener loyalty and high buying power—ideal leverage for B2B deals or live events.',
  },
  'online-bootcamp': {
    name: 'Cohort Bootcamp / Recorded Course',
    tagline: 'Video lessons + live Q&A + feedback loops for compounding education',
    unitLabel: 'student',
    keywords: ['course', 'bootcamp', 'cohort', 'kajabi', 'teachable', 'education', 'online'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Curriculum build, recording rig, video editing & LMS (Circle/Kajabi/Teachable) setup',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Teaching assistant / cohort manager & live streaming software',
    priceLabel: 'Tuition per Student',
    priceHint: 'Average net tuition collected per enrolled student',
    variableLabel: 'Direct Cost per Student',
    variableHint: 'Assignment reviews, workbooks/swag & completion rebates',
    volumeLabel: 'Monthly Enrollments',
    volumeHint: '35 students enrolled per monthly cohort',
    typicalPaybackHint: 'Industry avg: 2–4 mo',
    entrepreneurTip:
      'Completion rate and student case studies are your moat—strong word-of-mouth cuts paid acquisition from 25% of revenue to under 8%.',
  },
  'one-on-one-consulting': {
    name: '1-on-1 Consulting / Executive Coaching',
    tagline: 'Zero inventory, high-ticket expertise monetized directly',
    unitLabel: 'client',
    keywords: ['consulting', 'coaching', 'advisor', 'freelance', '1-on-1', 'strategy'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Portfolio site, scheduling/video stack & starter authority content',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Productivity SaaS, research databases & client coffee/workspace',
    priceLabel: 'Fee per Client',
    priceHint: 'Average package fee paid per client engagement',
    variableLabel: 'Direct Cost per Client',
    variableHint: 'Prep materials, contractor support or travel per engagement',
    volumeLabel: 'Monthly Clients',
    volumeHint: '10 active 1-on-1 clients or retainers/mo',
    typicalPaybackHint: 'Industry avg: <1 mo',
    entrepreneurTip:
      'Consulting carries almost zero startup risk and 80%+ margins, yet hits a time wall fast—productize into group cohorts once booked out.',
  },
  'offline-study-room': {
    name: '24/7 Unstaffed Study / Quiet Lounge',
    tagline: 'App-controlled door access & auto-lighting for hands-off recurring rent',
    unitLabel: 'member',
    keywords: ['study lounge', 'coworking', '24/7', 'unstaffed', 'quiet space', 'membership'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~67% soundproof partitions & 50 desks, ~15% smart access/CCTV, ~18% lease deposit',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~71% second-floor office rent, ~29% part-time cleaning, HVAC & Wi-Fi',
    priceLabel: 'Effective Monthly Pass',
    priceHint: 'Average monthly membership price (blending monthly/quarterly passes)',
    variableLabel: 'Utilities & Perks per Member',
    variableHint: 'Coffee, electricity & cleaning wear per active member',
    volumeLabel: 'New Monthly Passes',
    volumeHint: '38 new passes/mo during exam peaks; renewals sustain ~100 active desks',
    typicalPaybackHint: 'Industry avg: 10–16 mo',
    entrepreneurTip:
      'Location is everything—stay steps from universities, transit, or dense apartments, and budget cash for post-exam slow months.',
  },
  'kids-stem-studio': {
    name: 'Kids Coding / STEM & Art Studio',
    tagline: 'Neighborhood enrichment with term-based prepay driving strong cash',
    unitLabel: 'student',
    keywords: ['kids', 'stem', 'coding', 'robotics', 'art studio', 'education', 'enrichment'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~53% safe classroom build-out, ~26% laptops/kits/displays, ~21% deposit & local outreach',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~39% rent, ~54% 2 full-time instructors, ~7% utilities',
    priceLabel: 'Monthly Recognized Tuition',
    priceHint: 'Average monthly tuition earned per enrolled student',
    variableLabel: 'Materials & Instructor Bonus',
    variableHint: 'Consumable kits, craft supplies & per-class teacher bonus',
    volumeLabel: 'New Students / Mo',
    volumeHint: '18 new students/mo scaling toward 100+ active enrollments',
    typicalPaybackHint: 'Industry avg: 9–14 mo',
    entrepreneurTip:
      'Never confuse prepaid term cash with earned revenue—profit is only real once classes are delivered and parents renew for next term.',
  },
  'ai-skill-training': {
    name: 'AI Workflow / Career Upskilling Camp',
    tagline: 'Hands-on AI productivity workshops for teams & professionals',
    unitLabel: 'seat',
    keywords: ['ai training', 'workshop', 'upskilling', 'corporate training', 'career', 'education'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Case-study library, live sandbox accounts, landing page & initial launch ads',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Admissions/TA support plus shared demo AI subscriptions',
    priceLabel: 'Price per Seat',
    priceHint: 'Average net tuition paid per workshop seat',
    variableLabel: 'Direct Cost per Seat',
    variableHint: 'API lab credits, handouts & TA grading per attendee',
    volumeLabel: 'Monthly Seats Sold',
    volumeHint: '28 seats/mo (stack corporate team workshops for upside)',
    typicalPaybackHint: 'Industry avg: 2–3 mo',
    entrepreneurTip:
      'Tools change weekly—sell reusable templates and measurable time-savings case studies to push referrals past 35%.',
    customItems: {
      'ai-corp-training': {
        name: 'Custom B2B corporate workshop',
        note: 'Landing just one team training per month transforms profit',
      },
    },
  },
  'nail-lash-studio': {
    name: 'Nail & Lash / Boutique Beauty Studio',
    tagline: 'Aesthetic suite studio with 85%+ margins & high monthly repeat visits',
    unitLabel: 'client',
    keywords: ['nail salon', 'lash', 'beauty', 'studio', 'local', 'booking', 'appointment'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~45% chic interior build-out, ~33% tables/lamps/opening gel stock, ~22% lease deposit',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~48% suite rent, ~43% 1 nail tech base, ~9% utilities',
    priceLabel: 'Average Ticket per Client',
    priceHint: 'Average service spend per visit',
    variableLabel: 'Supplies per Client',
    variableHint: 'Gel polish, charms, disposables & removal supplies (<15% of ticket)',
    volumeLabel: 'Monthly Client Visits',
    volumeHint: '2 techs serving 6–7 clients/day ≈ 190 visits/mo',
    typicalPaybackHint: 'Industry avg: 3–6 mo',
    entrepreneurTip:
      'Acquire first visits via Google/Yelp/ClassPass deals, then rebook regulars directly via SMS/Instagram to stop paying marketplace fees.',
  },
  'pet-grooming-hotel': {
    name: 'Pet Grooming & Boarding Salon',
    tagline: 'Essential pet care: grooming brings traffic, boarding & retail drive profit',
    unitLabel: 'groom',
    keywords: ['pet', 'dog grooming', 'cat', 'boarding', 'pet salon', 'local', 'retail'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~52% waterproof build-out & cat suites, ~26% tubs/blowers/dryers, ~22% opening food & gear stock',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~49% neighborhood rent, ~44% 1–2 groomers, ~7% utilities & sanitation',
    priceLabel: 'Average Groom Ticket',
    priceHint: 'Average price paid per grooming appointment',
    variableLabel: 'Direct Cost per Groom',
    variableHint: 'Shampoo, blades, towels & groomer commission/consumables',
    volumeLabel: 'Monthly Grooms',
    volumeHint: '~12 pets/day ≈ 360 grooms/mo',
    typicalPaybackHint: 'Industry avg: 7–11 mo',
    entrepreneurTip:
      'Pure grooming caps out fast. Layer in holiday boarding and premium food/treats—peak holiday boarding alone can yield 30% of annual profit.',
    customItems: {
      'pet-food-boarding': {
        name: 'Boarding & pet food/retail margin',
        note: 'High-margin add-on from loyal grooming regulars & holidays',
      },
    },
  },
  'self-service-billiards': {
    name: '24/7 Unstaffed Billiards / Lounge',
    tagline: 'App-unlock smart tables running around the clock with minimal staff',
    unitLabel: 'session',
    keywords: ['billiards', 'pool hall', 'unstaffed', '24/7', 'lounge', 'arcade', 'local'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~58% 6–8 tables/rooms fit-out, ~27% tables & smart power-lock gear, ~15% deposit',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~71% upper/basement space rent, ~19% part-time cleaning/checks, ~10% Wi-Fi & HOA',
    priceLabel: 'Avg Spend per Session (2–3 hrs)',
    priceHint: 'Average ticket paid per table booking',
    variableLabel: 'Power & Reset Cost per Session',
    variableHint: 'HVAC electricity, chalk, tips & light turnaround supplies',
    volumeLabel: 'Monthly Paid Sessions',
    volumeHint: '8 tables/rooms averaging 26 bookings/day ≈ 780 sessions/mo',
    typicalPaybackHint: 'Industry avg: 9–14 mo',
    entrepreneurTip:
      'Audit hourly pricing and competitor density within 2 miles before signing a lease—and add a smart snack/drink fridge for easy extra margin.',
    customItems: {
      'billiards-vending': {
        name: 'Smart beverage & snack fridge net',
      },
    },
  },
  'boutique-fitness-studio': {
    name: 'Boutique PT / Pilates Studio',
    tagline: 'High-touch session packs instead of cheap gym memberships',
    unitLabel: 'session',
    keywords: ['fitness', 'pilates', 'personal training', 'yoga', 'studio', 'wellness', 'local'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~49% 1,100 sq ft build-out & showers, ~35% reformers/racks/weights, ~16% deposit',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~54% rent, ~38% coach base retainers, ~8% utilities & cleaning',
    priceLabel: 'Average Price per Session',
    priceHint: 'Recognized revenue per 1-on-1 or duet class taught',
    variableLabel: 'Coach Split per Session',
    variableHint: 'Per-session trainer commission plus laundry/water consumables',
    volumeLabel: 'Monthly Sessions Taught',
    volumeHint: '2–3 coaches averaging 7 sessions/day combined ≈ 210 sessions/mo',
    typicalPaybackHint: 'Industry avg: 8–13 mo',
    entrepreneurTip:
      'Success comes down to sessions per coach and pack renewal rate. Avoid oversized footprints that lock you into crushing fixed rent.',
  },
  'car-detailing-wrap': {
    name: 'Auto Detailing & PPF / Wrap Shop',
    tagline: 'Washes build trust; ceramic coating, tint & PPF wraps deliver profit',
    unitLabel: 'vehicle',
    keywords: ['auto detailing', 'car wash', 'ppf', 'vinyl wrap', 'tint', 'automotive', 'local'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~54% dust-free wrap bay & drainage, ~29% pressure gear/LEDs/starter film, ~17% deposit',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~48% 2-bay shop rent, ~45% 3 techs base pay, ~7% utilities',
    priceLabel: 'Blended Ticket per Vehicle',
    priceHint: 'Average revenue blending quick details with high-ticket wraps/PPF',
    variableLabel: 'Film, Chemicals & Tech Split',
    variableHint: 'PPF/tint material, coatings & per-job installer commission',
    volumeLabel: 'Monthly Vehicles Serviced',
    volumeHint: 'Detail traffic plus 8–12 PPF/tint jobs per month',
    typicalPaybackHint: 'Industry avg: 8–14 mo',
    entrepreneurTip:
      'Stand-alone car washes rarely print profit. Treat detailing as your lead-gen funnel into ceramic coatings, window tint, and full-body PPF.',
  },
  'home-cleaning-organizing': {
    name: 'Boutique Home Cleaning & Organizing',
    tagline: 'Appointment-only mobile crew—tiny CapEx, rapid payback',
    unitLabel: 'job',
    keywords: ['cleaning', 'maid service', 'home organizing', 'local service', 'mobile'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~56% commercial steamers/vacuums/tools, ~44% uniforms, insurance & local ads',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Small supply locker, scheduling software & local lead-gen spend',
    priceLabel: 'Average Price per Job',
    priceHint: 'Average ticket across deep cleans, move-outs & organizing',
    variableLabel: 'Direct Cost per Job',
    variableHint: 'Cleaner payout + eco supplies & transit (~50%–60% of job price)',
    volumeLabel: 'Monthly Jobs',
    volumeHint: '3–4 contractors completing ~110 jobs/mo',
    typicalPaybackHint: 'Industry avg: 2–3 mo',
    entrepreneurTip:
      'Recurring bi-weekly homes are pure gold. Lock in 30 recurring households and your monthly baseline revenue turns rock-solid.',
  },
  'design-brand-studio': {
    name: 'Brand & UI Design Studio',
    tagline: '1–3 person boutique delivering identity, web & product UI sprints',
    unitLabel: 'project',
    keywords: ['design studio', 'branding', 'ui/ux', 'agency', 'figma', 'b2b', 'creative'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~71% workstations & color-accurate displays, ~29% LLC & portfolio site',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Compact studio desks + collaborator + Adobe/Figma/font stack',
    priceLabel: 'Average Project Fee',
    priceHint: 'Average signed contract value per client project',
    variableLabel: 'Subcontract / Print / License Cost',
    variableHint: 'Illustration, licensed typefaces or mock-up prototypes per project',
    volumeLabel: 'Monthly Projects Delivered',
    volumeHint: '~2.8 completed projects/mo steady run-rate',
    typicalPaybackHint: 'Industry avg: 2–4 mo',
    entrepreneurTip:
      'Scope creep and slow invoices sink studios. Bill 50/30/20 milestones and cap revision rounds explicitly in every statement of work.',
  },
  'software-dev-agency': {
    name: 'Custom Software / App Dev Agency',
    tagline: 'Lean 3–5 person team shipping MVPs, apps & enterprise tools',
    unitLabel: 'project',
    keywords: ['dev agency', 'software outsourcing', 'mvp', 'app dev', 'engineering', 'b2b'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Office deposit, developer laptops & legal/entity setup',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      '3 core engineers/PM payroll, benefits & workspace',
    priceLabel: 'Average Contract Value',
    priceHint: 'Average signed build price per client project',
    variableLabel: 'Referral, QA & Cloud Costs',
    variableHint: 'Partner commissions, external QA & staging servers per build',
    volumeLabel: 'Projects Closed & Delivered / Mo',
    volumeHint: '~2.2 mid-sized builds delivered per month',
    typicalPaybackHint: 'Industry avg: 3–6 mo',
    entrepreneurTip:
      'Use internal starter kits and AI coding workflows to compress delivery hours—and convert launched builds into annual maintenance retainers.',
    customItems: {
      'agency-retainer': {
        name: 'Monthly client maintenance retainers',
      },
    },
  },
  'short-video-agency': {
    name: 'Short-Form Content / Social Agency',
    tagline: 'Monthly retainer + performance upside for recurring agency cash flow',
    unitLabel: 'client',
    keywords: ['social agency', 'tiktok agency', 'reels', 'content retainer', 'mcn', 'b2b'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~63% cameras/gimbals/mics, ~37% office deposit & spec reels',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Producer + shooter/editor + account lead (3-person pod)',
    priceLabel: 'Monthly Retainer per Client',
    priceHint: 'Average recurring monthly fee per brand client',
    variableLabel: 'Shoot & Travel Cost per Client',
    variableHint: 'Freelance editors, studio rentals & local shoot transit',
    volumeLabel: 'New Retainers / Mo',
    volumeHint: 'Start with 4 clients, add 3/mo to maintain 12–16 active accounts',
    typicalPaybackHint: 'Industry avg: 2–4 mo',
    entrepreneurTip:
      'Client churn (~14%/mo modeled) is the hidden killer. Specialize in 1–2 verticals with repeatable viral templates to cut production hours.',
  },
  'tax-overseas-agency': {
    name: 'Bookkeeping / Tax / Entity Formation',
    tagline: 'Non-discretionary compliance retainers with ultra-low churn',
    unitLabel: 'client',
    keywords: ['bookkeeping', 'accounting', 'tax', 'llc', 'company formation', 'b2b', 'retainer'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Licensing, practice-management software & starter SEO/content assets',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Accountant/advisor salaries & workspace overhead',
    priceLabel: 'Monthly Fee per Client',
    priceHint: 'Average monthly bookkeeping/compliance retainer',
    variableLabel: 'Software & Filing Time / Client',
    variableHint: 'Accounting seat licenses & allocated analyst hours per account',
    volumeLabel: 'New Retainers / Mo',
    volumeHint: '18 new SMB clients/mo with ~97.5% monthly retention',
    typicalPaybackHint: 'Industry avg: 4–7 mo',
    entrepreneurTip:
      'Compliance firms start slow and compound into annuity streams. Upsell entity formation, trademarks & annual filings for quick upfront cash.',
    customItems: {
      'tax-setup-fee': {
        name: 'Entity formation & trademark setup fees',
      },
    },
  },
  'ai-automation-agency': {
    name: 'AI Automation Agency (AAA)',
    tagline: 'Deploy AI support bots, RAG knowledge bases & workflow automations',
    unitLabel: 'project',
    keywords: ['ai agency', 'automation', 'rpa', 'agents', 'workflow', 'b2b', 'consulting'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Reusable demo workflows, staging servers & API test credits',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'AI tooling stack + part-time contractor support',
    priceLabel: 'Fee per Implementation',
    priceHint: 'Average build fee per business automation deployment',
    variableLabel: 'API Tests & Subcontract Cost',
    variableHint: 'Token testing, hosting setup & integration freelancer costs',
    volumeLabel: 'Deployments / Mo',
    volumeHint: '2 SMB automation builds shipped per month',
    typicalPaybackHint: 'Industry avg: 1–2 mo',
    entrepreneurTip:
      'Never pitch “AI hype.” Show the owner the exact headcount hours saved per year—when ROI pays back in 90 days, deals close twice as fast.',
  },
  '3d-print-toys': {
    name: '3D Print Farm / Desk Collectibles',
    tagline: 'Fleet of high-speed multicolor printers—print on demand, zero molds',
    unitLabel: 'item',
    keywords: ['3d printing', 'bambu', 'etsy', 'collectibles', 'figurines', 'maker', 'product'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~74% 6–8 high-speed multicolor printers, ~26% racks, filament dryers & starter PLA',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Small studio rent + 24/7 power bill + spare nozzles & belts',
    priceLabel: 'Average Price per Item',
    priceHint: 'Average net price sold per printed piece',
    variableLabel: 'Direct Cost per Item',
    variableHint: 'PLA/PETG filament + protective mailer + shipping (~20%–30% of price)',
    volumeLabel: 'Monthly Items Sold',
    volumeHint: '8 printers yielding 15–20 pcs/day ≈ 460 items/mo',
    typicalPaybackHint: 'Industry avg: 3–5 mo',
    entrepreneurTip:
      'Free open-source STLs race to the bottom fast. Win with original designs, custom engraving, or clever functional accessories.',
  },
  'cultural-creative-merch': {
    name: 'Indie Merch / Pins & Stationery',
    tagline: 'Enamel pins, totes & magnets via Etsy/Shopify plus boutique consignment',
    unitLabel: 'item',
    keywords: ['merch', 'enamel pins', 'stickers', 'tote bag', 'etsy', 'stationery', 'indie brand'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~78% multi-SKU molds & small-batch manufacturing, ~22% packaging & product shoot',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Packing studio share + organic content & store maintenance',
    priceLabel: 'Average Price per Item',
    priceHint: 'Average retail price per merch piece',
    variableLabel: 'Direct Cost per Item',
    variableHint: 'Unit manufacturing, backing card/packaging & parcel postage',
    volumeLabel: 'Monthly Items Sold',
    volumeHint: 'Etsy + Shopify + local bookshop consignment ≈ 900 items/mo',
    typicalPaybackHint: 'Industry avg: 3–6 mo',
    entrepreneurTip:
      'Launching too many SKUs traps cash in dead stock. Validate demand with pre-orders or 200-unit micro-runs before scaling.',
  },
  'smart-hardware-kickstarter': {
    name: 'Smart Hardware / Kickstarter Launch',
    tagline: 'Crowdfund before mass tooling—heavy upfront CapEx, massive upside',
    unitLabel: 'unit',
    keywords: ['hardware', 'kickstarter', 'crowdfunding', 'iot', 'tooling', 'product', 'startup'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~32% ID/mechanical/PCB prototypes, ~42% injection molds & FCC/CE certs, ~26% campaign video & pre-launch ads',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Lean R&D/ops team + customer support + 3PL warehouse',
    priceLabel: 'Average Retail Price',
    priceHint: 'Average blended price across Kickstarter tiers & DTC',
    variableLabel: 'Landed COGS per Unit',
    variableHint: 'BOM + SMT assembly + testing + box & freight (keep ≤ 33% of retail)',
    volumeLabel: 'Monthly Units Shipped',
    volumeHint: '260 units/mo sustained DTC volume post-campaign',
    typicalPaybackHint: 'Industry avg: 9–15 mo',
    entrepreneurTip:
      'Target retail price ≥ 3x BOM cost—and always hold a 30% contingency buffer for mold revisions and certification delays.',
  },
  'indie-fashion-brand': {
    name: 'Indie Apparel / Designer Label',
    tagline: 'Small-batch agile runs powered by Instagram/TikTok styling content',
    unitLabel: 'garment',
    keywords: ['fashion', 'apparel', 'streetwear', 'clothing', 'designer', 'dtc', 'ecommerce'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~67% fabrics & small-batch cut-and-sew, ~20% lookbook shoot, ~13% store setup/deposit',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Showroom/sample room + 1 patternmaker or ops/support hire',
    priceLabel: 'Average Price per Piece',
    priceHint: 'Average ticket per garment sold',
    variableLabel: 'Direct Cost per Piece',
    variableHint: 'CMT manufacturing + trims/box + two-way shipping/return exposure',
    volumeLabel: 'Monthly Pieces Shipped',
    volumeHint: '420 shipped/mo (modeled with realistic ~28% apparel return rate)',
    typicalPaybackHint: 'Industry avg: 7–12 mo',
    entrepreneurTip:
      'Two metrics decide fashion survival: return rate and unsold seasonal stock. Model returns honestly instead of celebrating raw GMV.',
  },
  'aroma-lifestyle-brand': {
    name: 'Scented Candles / Home Fragrance Brand',
    tagline: 'Private-label MOQ launch targeting high-margin gifting occasions',
    unitLabel: 'box',
    keywords: ['candles', 'home fragrance', 'diffuser', 'gifting', 'private label', 'dtc', 'brand'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Typical split: ~65% private-label MOQ vessels & gift boxes, ~23% branding & photography, ~12% safety/IFRA testing',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      '3PL storage, content shoots & lean brand operations',
    priceLabel: 'Average Price per Box',
    priceHint: 'Average retail price per candle or gift set',
    variableLabel: 'Direct Cost per Box',
    variableHint: 'Filled vessel, luxury gift box & shatter-proof parcel (~20%–25% of price)',
    volumeLabel: 'Monthly Boxes Sold',
    volumeHint: '680 boxes/mo from organic social + holiday/gift surges',
    typicalPaybackHint: 'Industry avg: 4–7 mo',
    entrepreneurTip:
      'Repeat cycles lag daily essentials, so win on corporate & holiday gifting—presentation lifts perceived value to 75%+ gross margin.',
  },
  'paid-ads-campaign': {
    name: 'Paid Social Ads ROI (Meta / TikTok)',
    tagline: 'Model true contribution profit, CPA & breakeven ROAS',
    unitLabel: 'conversion',
    keywords: ['paid ads', 'meta ads', 'tiktok ads', 'google ads', 'roas', 'cpa', 'marketing'],
    initialLabel: 'Creative & Landing Page Budget',
    initialHint:
      'Initial UGC/video ad creative shoot and conversion landing-page build',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Media-buyer retainer/salary + attribution & analytics software',
    priceLabel: 'Average Order Value',
    priceHint: 'Net revenue collected per converted order',
    variableLabel: 'COGS & Fulfillment / Order',
    variableHint: 'Product cost & shipping only (ad CPA is modeled separately in Advanced Settings)',
    volumeLabel: 'Monthly Conversions',
    volumeHint: '1,200 valid paid orders/mo during campaign window',
    typicalPaybackHint: 'Monthly settlement · validate Month 1',
    entrepreneurTip:
      'Never judge ads by GMV ÷ ad spend. Deduct returns, fees, and COGS so you measure true contribution profit ÷ total ad spend.',
  },
  'kol-seeding-campaign': {
    name: 'Creator / Influencer Seeding Campaign',
    tagline: 'Evaluate micro/mid creator fees, gifted units & tail-end payback',
    unitLabel: 'order',
    keywords: ['influencer', 'seeding', 'kol', 'ugc', 'gifting', 'marketing', 'campaign'],
    initialLabel: 'Upfront Campaign Spend',
    initialHint:
      'Flat fees plus gifted product/shipping for an initial batch of 20 micro/mid creators',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Influencer outreach coordinator + creator discovery platform',
    priceLabel: 'Average Order Value',
    priceHint: 'Average net order value generated by seeded traffic',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Product COGS, packaging & fulfillment per shipped order',
    volumeLabel: 'Monthly Orders',
    volumeHint: '750 orders/mo blending creator spikes with branded search tail',
    typicalPaybackHint: 'Industry avg: 2–4 mo tail payback',
    entrepreneurTip:
      'Seeding rarely breaks even in Week 1—the real payoff lands in Months 2–3 through organic branded search and repeat orders.',
  },
  'popup-expo-event': {
    name: 'Pop-Up Shop / Trade Show ROI',
    tagline: 'Short burst CapEx paired with on-site sales & post-event lead tail',
    unitLabel: 'order',
    keywords: ['pop-up', 'trade show', 'expo', 'event', 'retail activation', 'marketing'],
    initialLabel: 'Upfront Event Spend',
    initialHint:
      'Typical split: ~53% booth/atrium space rent, ~35% build-out & signage, ~12% travel & freight',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'On-site temp staff plus post-event email/SMS follow-up ops',
    priceLabel: 'Average Order Value',
    priceHint: 'Average spend per on-site or converted lead order',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'COGS, event packaging & shipping for follow-up orders',
    volumeLabel: 'Monthly Orders',
    volumeHint: 'On-site sales plus converted QR/email leads (naturally tapers post-event)',
    typicalPaybackHint: 'Industry avg: 1–3 mo post-event',
    entrepreneurTip:
      'Never leave a pop-up with just photos—capture 60%+ of visitors via QR/SMS perks so post-event repeats drive your true ROI.',
  },
  'private-referral-campaign': {
    name: 'Customer Referral / Affiliate Loop',
    tagline: 'Model double-sided referral payouts vs. real retained profit',
    unitLabel: 'order',
    keywords: ['referral', 'affiliate', 'word of mouth', 'growth loop', 'loyalty', 'marketing'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Referral creative kit, tracking software & early-adopter launch prizes',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Ongoing community management & affiliate payout ops',
    priceLabel: 'Average Order Value',
    priceHint: 'Average order value per referred customer',
    variableLabel: 'Direct Cost per Order',
    variableHint: 'Core fulfillment cost (20% referral reward is already set in Marketing %)',
    volumeLabel: 'Monthly Referred Orders',
    volumeHint: '480 referred orders/mo driven by existing buyers',
    typicalPaybackHint: 'Month 1 payback',
    entrepreneurTip:
      'Paying 15%–25% commission hurts less than volatile ad auctions—just ensure post-commission contribution margin stays above 40%.',
  },
  'xianyu-resell': {
    name: 'eBay / Depop / Mercari Reselling',
    tagline: '1 hour after work—near-zero capital side hustle for first profit',
    unitLabel: 'flip',
    keywords: ['ebay', 'depop', 'mercari', 'poshmark', 'reselling', 'flipping', 'side hustle'],
    initialLabel: 'Upfront Cash Needed',
    initialHint:
      'Revolving sourcing float & basic photo backdrop/shipping supplies',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Minimal marketplace store subscription & packing tape/labels',
    priceLabel: 'Average Sale Price',
    priceHint: 'Average final sold price per flipped item',
    variableLabel: 'Sourcing & Shipping Cost',
    variableHint: 'Thrift/wholesale item cost plus carrier shipping label',
    volumeLabel: 'Monthly Flips Sold',
    volumeHint: '~3 flips/day ≈ 95 orders/mo',
    typicalPaybackHint: 'Month 1 payback',
    entrepreneurTip:
      'Skip hyper-competitive commodity flips. Specialize in one niche you know cold (camping gear, vintage tech, footwear) and target 25%–35%+ net spread.',
  },
  'ai-custom-art-service': {
    name: 'AI Custom Art / Product Photo Gig',
    tagline: 'Solo studio replacing slow shoots with fast AI visual workflows',
    unitLabel: 'order',
    keywords: ['ai art', 'midjourney', 'product photography', 'storybook', 'etsy', 'side hustle'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'Sample portfolio build & Etsy / Instagram / Fiverr storefront setup',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'AI image/video tool subscriptions plus cloud GPU credits',
    priceLabel: 'Average Price per Order',
    priceHint: 'Average net fee per custom visual package',
    variableLabel: 'Compute & Retouch Cost',
    variableHint: 'Generation credits, print fulfillment or minor manual polish',
    volumeLabel: 'Monthly Orders',
    volumeHint: '1–2 orders/day from Etsy/Instagram ≈ 55 orders/mo',
    typicalPaybackHint: 'Month 1 payback',
    entrepreneurTip:
      'Don’t race to the bottom on cheap avatars—sell pet memorial storybooks or e-commerce model swaps for 10x higher ticket prices.',
  },
  'weekend-market-stall': {
    name: 'Weekend Farmers / Makers Market Stall',
    tagline: 'Test a physical product for pocket change before signing a lease',
    unitLabel: 'item',
    keywords: ['market stall', 'farmers market', 'pop-up', 'booth', 'weekend', 'side hustle'],
    initialLabel: 'Upfront Gear & Stock',
    initialHint:
      'Pop-up canopy, folding cart, lights, prep/brew gear & opening supplies',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      '8 weekend market days/mo (per-day booth fee × 8 days)',
    priceLabel: 'Average Price per Item',
    priceHint: 'Average price paid per drink, bake or craft sold',
    variableLabel: 'Direct Cost per Item',
    variableHint: 'Ingredients/materials plus branded cups or bags',
    volumeLabel: 'Monthly Items Sold',
    volumeHint: '8 market days × ~45 items/day ≈ 360 items/mo',
    typicalPaybackHint: 'Industry avg: 2–3 mo',
    entrepreneurTip:
      'Weather wipes out outdoor weekends—always leave buffer for rainouts. Best hidden perk: live customer feedback with zero lease risk.',
  },
  'freelance-photography': {
    name: 'Freelance Portrait / Product Photography',
    tagline: 'Monetize weekends with zero rent & high per-shoot rates',
    unitLabel: 'shoot',
    keywords: ['photography', 'portraits', 'product photos', 'wedding', 'freelance', 'side hustle'],
    initialLabel: 'Upfront Gear Spend',
    initialHint:
      'Full-frame body, prime lens & strobe (slide to 0 if you already own gear!)',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Lightroom/editing suite, client gallery cloud & small props',
    priceLabel: 'Average Rate per Shoot',
    priceHint: 'Average package fee per booked shoot',
    variableLabel: 'Direct Cost per Shoot',
    variableHint: 'Travel, studio/permit fees, retouch outsource or prints',
    volumeLabel: 'Monthly Shoots',
    volumeHint: '14 weekend/holiday shoots per month (~3–4/week)',
    typicalPaybackHint: 'Industry avg: 2–3 mo',
    entrepreneurTip:
      'Already own a camera? Set upfront cost to 0 to see pure profit. Niches like elopements, pets & e-commerce shots convert far better than generic portraits.',
  },
  'airbnb-homestay': {
    name: 'Airbnb / Short-Term Rental Arbitrage',
    tagline: 'Lease, stage with tasteful decor & list at premium nightly ADR',
    unitLabel: 'night',
    keywords: ['airbnb', 'short-term rental', 'str', 'arbitrage', 'vrbo', 'hospitality', 'side hustle'],
    initialLabel: 'Upfront Setup Spend',
    initialHint:
      'Typical split: ~38% deposit & first month rent, ~54% furniture/decor/projector staging, ~8% smart lock & listing photos',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Typical split: ~87% base long-term lease, ~13% HOA, Wi-Fi & base utilities',
    priceLabel: 'Average Daily Rate (ADR)',
    priceHint: 'Average nightly rate collected per booked night',
    variableLabel: 'Turnover Cleaning & Linens',
    variableHint: 'Cleaning, laundry & guest consumables allocated per night',
    volumeLabel: 'Booked Nights / Mo',
    volumeHint: '~70% average occupancy ≈ 21 nights/mo (cap realistically at 28–30)',
    typicalPaybackHint: 'Industry avg: 12–18 mo',
    entrepreneurTip:
      'Never model 100% occupancy—65%–75% is urban reality. Confirm HOA rules and local short-term rental permits before signing any lease.',
  },
  'blank-custom': {
    name: 'Custom Blank Financial Model',
    tagline: 'Start fresh for any business, investment or side project',
    unitLabel: 'unit',
    keywords: ['custom', 'blank', 'general', 'startup', 'investment', 'roi', 'model'],
    initialLabel: 'Upfront Launch Spend',
    initialHint:
      'All one-time startup costs: equipment, dev, opening stock, deposits & permits',
    fixedLabel: 'Monthly Fixed Costs',
    fixedHint:
      'Recurring costs you pay even with zero sales: rent, base payroll, servers & SaaS',
    priceLabel: 'Average Price per Unit',
    priceHint: 'Net average price customers pay per unit sold',
    variableLabel: 'Direct Cost per Unit',
    variableHint: 'COGS, materials, packaging, shipping or fulfillment tied to each unit',
    volumeLabel: 'Monthly Units Sold',
    volumeHint: 'Expected steady monthly volume (switch to SaaS or Sponsorship mode anytime)',
    typicalPaybackHint: 'Calculated live from your inputs',
    entrepreneurTip:
      'Expand “Advanced Assumptions & Custom Line Items” below to switch engines (Transactional / SaaS / Sponsorship) and add unlimited custom items.',
  },
}

export default templates
