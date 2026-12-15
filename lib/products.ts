export interface Product {
  id: number;
  slug: string;
  name: string;
  category: 'Outerwear' | 'Tailoring' | 'Knitwear' | 'Bags' | 'Footwear';
  price: number;
  compareAt?: number;
  sku: string;
  rating: number;
  reviewCount: number;
  badge?: 'NEW DROP' | 'BESTSELLER' | 'LIMITED' | 'ARCHIVE';
  fabric: string;
  origin: string;
  care: string;
  sizes: string[];
  colors: string[];
  img: string;
  desc: string;
}

export interface LookbookSet {
  id: string;
  title: string;
  subtitle: string;
  season: string;
  img: string;
  productIds: number[];
  story: string;
}

export interface ClientReview {
  id: string;
  author: string;
  location: string;
  item: string;
  rating: number;
  date: string;
  comment: string;
}

export interface AtelierFaq {
  q: string;
  a: string;
}

export const SITE_URL = 'https://veloura-nextjs.vercel.app';

export const products: Product[] = [
  {
    id: 1,
    slug: 'travertine-wool-overcoat',
    name: 'Travertine Wool Overcoat',
    category: 'Outerwear',
    price: 340,
    compareAt: 410,
    sku: 'VLR-0401',
    rating: 4.9,
    reviewCount: 64,
    badge: 'BESTSELLER',
    fabric: '480gsm Japanese Boiled Wool',
    origin: 'Milled in Bishu, Japan',
    care: 'Specialist dry clean only. Steam lightly between wears.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#e8dfd3', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
    desc: 'Architectural oversized wool overcoat tailored with structured drop shoulders, concealed storm placket, and matte horn buttons.'
  },
  {
    id: 2,
    slug: 'noir-structured-bomber',
    name: 'Noir Structured Bomber',
    category: 'Outerwear',
    price: 240,
    sku: 'VLR-0402',
    rating: 4.8,
    reviewCount: 41,
    badge: 'NEW DROP',
    fabric: 'Water-Repellent Japanese Twill',
    origin: 'Cut & Sewn in Porto, Portugal',
    care: 'Spot clean or gentle dry clean. Do not tumble dry.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#1c1917', '#c2593f', '#526658'],
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    desc: 'Cropped boxy silhouette finished with matte gunmetal two-way RiRi zipper, ribbed virgin-wool cuffs, and brushed cupro lining.'
  },
  {
    id: 3,
    slug: 'terracotta-pleated-trousers',
    name: 'Terracotta Pleated Trousers',
    category: 'Tailoring',
    price: 195,
    sku: 'VLR-0403',
    rating: 4.9,
    reviewCount: 53,
    badge: 'BESTSELLER',
    fabric: 'Italian Virgin Wool Blend',
    origin: 'Woven in Biella, Italy',
    care: 'Dry clean recommended. Press along crease with damp cloth.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#c2593f', '#6b635b', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
    desc: 'Wide-leg tailored trousers crafted with deep double front pleats, extended waist tab, and clean architectural drape.'
  },
  {
    id: 4,
    slug: 'champagne-merino-knit',
    name: 'Champagne Merino Knit',
    category: 'Knitwear',
    price: 180,
    sku: 'VLR-0404',
    rating: 4.8,
    reviewCount: 38,
    fabric: '100% Extra-Fine Australian Merino',
    origin: 'Knitted in Hawick, Scotland',
    care: 'Hand wash cold with wool detergent. Reshape and dry flat.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#e8dfd3', '#526658', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    desc: 'Relaxed drop-shoulder 7-gauge ribbed crewneck knitted for effortless three-season layering without pilling.'
  },
  {
    id: 5,
    slug: 'atelier-silk-crossbody',
    name: 'Atelier Silk Crossbody',
    category: 'Bags',
    price: 165,
    sku: 'VLR-0405',
    rating: 4.9,
    reviewCount: 29,
    badge: 'LIMITED',
    fabric: 'Full-Grain Calfskin & Raw Silk',
    origin: 'Handcrafted in Florence, Italy',
    care: 'Wipe with soft dry cloth. Store in included organic dust bag.',
    sizes: ['One Size'],
    colors: ['#c2593f', '#1c1917', '#d6c7b2'],
    img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    desc: 'Structured evening carry with concealed neodymium magnetic closure, suede interior, and adjustable calfskin strap.'
  },
  {
    id: 6,
    slug: 'monolith-leather-weekender',
    name: 'Monolith Leather Weekender',
    category: 'Bags',
    price: 290,
    compareAt: 340,
    sku: 'VLR-0406',
    rating: 5.0,
    reviewCount: 47,
    badge: 'BESTSELLER',
    fabric: 'Vegetable-Tanned Full-Grain Leather',
    origin: 'Tanned in Tuscany, Italy',
    care: 'Condition twice yearly with neutral beeswax leather balm.',
    sizes: ['One Size'],
    colors: ['#1c1917', '#7c5338'],
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    desc: 'Architectural 48-hour travel duffle featuring a padded 16-inch laptop compartment, solid brass feet, and cabin-approved proportions.'
  },
  {
    id: 7,
    slug: 'belgian-linen-shirt',
    name: 'Belgian Linen Architectural Shirt',
    category: 'Tailoring',
    price: 155,
    sku: 'VLR-0407',
    rating: 4.8,
    reviewCount: 33,
    fabric: '100% Heavyweight Belgian Linen',
    origin: 'Woven in Flanders, Belgium',
    care: 'Machine wash cold gentle cycle. Hang dry for natural texture.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#faf7f2', '#1c1917', '#526658'],
    img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
    desc: 'Crisp dropped-shoulder shirting with concealed front placket, deep box pleat back, and smoked mother-of-pearl cuff buttons.'
  },
  {
    id: 8,
    slug: 'sienna-cashmere-scarf',
    name: 'Sienna Cashmere Scarf',
    category: 'Knitwear',
    price: 125,
    sku: 'VLR-0408',
    rating: 4.9,
    reviewCount: 52,
    fabric: '100% Brushed Scottish Cashmere',
    origin: 'Spun in Elgin, Scotland',
    care: 'Dry clean or hand wash cold. Dry flat away from direct heat.',
    sizes: ['One Size'],
    colors: ['#c2593f', '#e8dfd3'],
    img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80',
    desc: 'Generously proportioned brushed 2-ply cashmere wrap finished with hand-rolled selvedge edges and tonal weave.'
  },
  {
    id: 9,
    slug: 'obsidian-double-breasted-blazer',
    name: 'Obsidian Double-Breasted Blazer',
    category: 'Tailoring',
    price: 315,
    sku: 'VLR-0409',
    rating: 4.9,
    reviewCount: 28,
    badge: 'NEW DROP',
    fabric: 'Super 130s Italian Tropical Wool',
    origin: 'Tailored in Milan, Italy',
    care: 'Dry clean only. Hang on wide wooden shoulder hanger.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#1c1917', '#44403c'],
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    desc: 'Half-canvassed double-breasted jacket with peak lapels, natural unpadded shoulder line, and breathable Bemberg lining.'
  },
  {
    id: 10,
    slug: 'sandstone-trench-mac',
    name: 'Sandstone Gabardine Trench',
    category: 'Outerwear',
    price: 365,
    sku: 'VLR-0410',
    rating: 4.9,
    reviewCount: 36,
    badge: 'LIMITED',
    fabric: '3-Ply Organic Cotton Gabardine',
    origin: 'Woven in Manchester, UK',
    care: 'Dry clean only. Re-proof water-repellent finish annually.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#d6c7b2', '#526658'],
    img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=80',
    desc: 'Full-length raglan-sleeve macintosh coat featuring storm flap, deep welt pockets, and detachable tonal waist belt.'
  },
  {
    id: 11,
    slug: 'espresso-ribbed-turtleneck',
    name: 'Espresso Cashmere Turtleneck',
    category: 'Knitwear',
    price: 210,
    sku: 'VLR-0411',
    rating: 4.8,
    reviewCount: 24,
    fabric: '70% Merino / 30% Inner Mongolian Cashmere',
    origin: 'Knitted in Umbria, Italy',
    care: 'Hand wash cold inside out. Lay flat on towel to dry.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#3f2e21', '#1c1917', '#e8dfd3'],
    img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
    desc: 'Plush fisherman-rib turtleneck engineered with articulated saddle shoulders for clean layering under structured coats.'
  },
  {
    id: 12,
    slug: 'sculpted-chelsea-boot',
    name: 'Sculpted Calfskin Chelsea Boot',
    category: 'Footwear',
    price: 285,
    sku: 'VLR-0412',
    rating: 4.9,
    reviewCount: 44,
    badge: 'NEW DROP',
    fabric: 'Box Calfskin & Vibram Commando Sole',
    origin: 'Goodyear-Welted in Marche, Italy',
    care: 'Brush off dust after wear; polish with black cream polish.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['#1c1917', '#5c4033'],
    img: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80',
    desc: 'Square-toe architectural Chelsea boot built on a weatherproof Goodyear welt with cushioned vegetable-tanned footbed.'
  },
  {
    id: 13,
    slug: 'atelier-penny-loafer',
    name: 'Atelier Hand-Sewn Loafer',
    category: 'Footwear',
    price: 245,
    sku: 'VLR-0413',
    rating: 4.8,
    reviewCount: 31,
    badge: 'ARCHIVE',
    fabric: 'Full-Grain Suede & Leather Outsole',
    origin: 'Hand-Lasted in Almansa, Spain',
    care: 'Use brass suede brush and protective water-repellent spray.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['#7c5338', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80',
    desc: 'Unlined soft-apron penny loafer that molds to the foot from day one, finished with stacked leather heel.'
  },
  {
    id: 14,
    slug: 'architect-tote-canvas',
    name: 'Architect Waxed Canvas Tote',
    category: 'Bags',
    price: 145,
    sku: 'VLR-0414',
    rating: 4.7,
    reviewCount: 19,
    fabric: '18oz Scottish Waxed Cotton & Bridle Leather',
    origin: 'Crafted in Lisbon, Portugal',
    care: 'Sponge clean with cold water only. Do not machine wash.',
    sizes: ['One Size'],
    colors: ['#526658', '#1c1917', '#e8dfd3'],
    img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    desc: 'Structured daily carryall with riveted bridle-leather handles, internal 15-inch laptop sleeve, and key lanyard.'
  },
  {
    id: 15,
    slug: 'slate-cropped-overshirt',
    name: 'Slate Heavyweight Overshirt',
    category: 'Outerwear',
    price: 190,
    sku: 'VLR-0415',
    rating: 4.8,
    reviewCount: 27,
    fabric: '420gsm Brushed Melton Wool',
    origin: 'Sewn in Porto, Portugal',
    care: 'Dry clean or cool steam refresh.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#475569', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=80',
    desc: 'Transitional shirt-jacket with twin bellow chest pockets, corozo nut buttons, and straight architectural hem.'
  },
  {
    id: 16,
    slug: 'ivory-silk-column-trouser',
    name: 'Ivory Raw-Silk Column Trouser',
    category: 'Tailoring',
    price: 225,
    sku: 'VLR-0416',
    rating: 4.9,
    reviewCount: 22,
    badge: 'LIMITED',
    fabric: '100% Heavyweight Dupioni Raw Silk',
    origin: 'Woven in Como, Italy',
    care: 'Specialist dry clean only.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#faf7f2', '#d6c7b2'],
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
    desc: 'Fluid high-waisted column trousers with matte slub silk texture and concealed side-zip closure.'
  }
];

export const LOOKBOOK_SETS: LookbookSet[] = [
  {
    id: 'look-01',
    title: 'Look 01 — Sunlit Brutalism',
    subtitle: 'Milanese Tailoring meets Japanese Boiled Wool',
    season: 'AW26 CAMPAIGN',
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
    productIds: [1, 3, 12],
    story: 'Anchored by our 480gsm Travertine Overcoat layered over wide-leg Terracotta Pleated Trousers and grounded with the Goodyear-welted Chelsea Boot.'
  },
  {
    id: 'look-02',
    title: 'Look 02 — Monolith Transit',
    subtitle: '48-Hour Architectural Travel Uniform',
    season: 'CAPSULE EDIT',
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    productIds: [2, 4, 6],
    story: 'Water-repellent Japanese twill paired with 7-gauge Australian merino and our cabin-ready Tuscan vegetable-tanned leather weekender.'
  },
  {
    id: 'look-03',
    title: 'Look 03 — Gallery Evening',
    subtitle: 'Fluid Minimalism in Obsidian & Silk',
    season: 'ATELIER EVENING',
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    productIds: [9, 7, 5],
    story: 'Half-canvassed Super 130s double-breasted suiting paired with crisp Belgian linen shirting and the structured Florence calfskin crossbody.'
  }
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Amara K.',
    location: 'London, UK',
    item: 'Travertine Wool Overcoat',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The drape on the 480gsm Japanese wool is unreal. It holds its architectural shoulder shape effortlessly even over thick knitwear.'
  },
  {
    id: 'rev-2',
    author: 'Marcus V.',
    location: 'New York, US',
    item: 'Monolith Leather Weekender',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Took this on four transatlantic flights already. The Tuscan leather patina gets richer every week and the 16-inch laptop sleeve is a lifesaver.'
  },
  {
    id: 'rev-3',
    author: 'Elena R.',
    location: 'Milan, IT',
    item: 'Terracotta Pleated Trousers',
    rating: 5,
    date: '1 month ago',
    comment: 'Finally a wide-leg trouser with real Biella wool weight and zero synthetic sheen. Ordered the Ivory Raw-Silk pair right after.'
  },
  {
    id: 'rev-4',
    author: 'Tobi A.',
    location: 'Lagos, NG',
    item: 'Belgian Linen Architectural Shirt',
    rating: 5,
    date: '1 month ago',
    comment: 'Heavyweight Belgian linen that stays breathable in warm weather without looking rumpled. Express DHL delivery arrived in 3 days.'
  },
  {
    id: 'rev-5',
    author: 'Sora T.',
    location: 'Tokyo, JP',
    item: 'Sculpted Calfskin Chelsea Boot',
    rating: 5,
    date: '5 weeks ago',
    comment: 'Zero break-in pain and the square-toe silhouette looks razor sharp with cropped trousers. Easily rivals boots twice the price.'
  },
  {
    id: 'rev-6',
    author: 'Claire D.',
    location: 'Paris, FR',
    item: 'Champagne Merino Knit',
    rating: 4.9,
    date: '6 weeks ago',
    comment: 'Dense 7-gauge knit that feels substantial without bulk. Zero pilling after a full month of daily rotation.'
  }
];

export const ATELIER_FAQS: AtelierFaq[] = [
  {
    q: 'How does VELOURA sizing run across Outerwear and Tailoring?',
    a: 'Our coats and overshirts are cut with an architectural relaxed shoulder for layering. Take your usual size for the intended runway drape, or size down one for a closer tailored silhouette. Trousers are true-to-waist with a generous leg.'
  },
  {
    q: 'Do you ship internationally and are duties included?',
    a: 'Yes — all orders over $250 receive complimentary DHL Express shipping worldwide (2–4 business days). All customs duties and import taxes are calculated transparently at checkout with zero surprise courier fees.'
  },
  {
    q: 'What is your return and size-exchange policy?',
    a: 'Unworn pieces with original numbered atelier tags may be returned or exchanged free of charge within 30 days of delivery. Instant size exchanges ship as soon as your return label is scanned.'
  },
  {
    q: 'Where are VELOURA fabrics milled and garments produced?',
    a: 'We partner directly with family-owned heritage mills in Bishu (Japan), Biella (Italy), Hawick (Scotland), and Flanders (Belgium). Every garment carries a batch serial number tracing its mill and atelier.'
  },
  {
    q: 'How do I apply a promo code or bundle discount?',
    a: 'Open the Atelier Bag drawer or visit /checkout and enter code VELOURA10 for 10% off your order. Complete Lookbook sets can also be added in one click directly from the Editorial Lookbook section.'
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
