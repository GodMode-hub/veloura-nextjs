export interface Product {
  id: number;
  slug: string;
  name: string;
  category: 'Outerwear' | 'Tailoring' | 'Knitwear' | 'Bags';
  price: number;
  sku: string;
  rating: number;
  fabric: string;
  sizes: string[];
  colors: string[];
  img: string;
  desc: string;
}

export const SITE_URL = 'https://veloura-nextjs.vercel.app';

export const products: Product[] = [
  {
    id: 1,
    slug: 'travertine-wool-overcoat',
    name: 'Travertine Wool Overcoat',
    category: 'Outerwear',
    price: 340,
    sku: 'VLR-0401',
    rating: 4.9,
    fabric: '480gsm Japanese Boiled Wool',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#e8dfd3', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
    desc: 'Architectural oversized wool overcoat tailored with structured drop shoulders and matte horn buttons.'
  },
  {
    id: 2,
    slug: 'noir-structured-bomber',
    name: 'Noir Structured Bomber',
    category: 'Outerwear',
    price: 240,
    sku: 'VLR-0402',
    rating: 4.8,
    fabric: 'Water-Repellent Japanese Twill',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#1c1917', '#c2593f', '#526658'],
    img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    desc: 'Cropped boxy silhouette finished with matte gunmetal two-way zip and brushed cupro lining.'
  },
  {
    id: 3,
    slug: 'terracotta-pleated-trousers',
    name: 'Terracotta Pleated Trousers',
    category: 'Tailoring',
    price: 195,
    sku: 'VLR-0403',
    rating: 4.9,
    fabric: 'Italian Virgin Wool Blend',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#c2593f', '#6b635b', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80',
    desc: 'Wide-leg tailored trousers crafted with double front pleats and clean architectural drape.'
  },
  {
    id: 4,
    slug: 'champagne-merino-knit',
    name: 'Champagne Merino Knit',
    category: 'Knitwear',
    price: 180,
    sku: 'VLR-0404',
    rating: 4.8,
    fabric: '100% Extra-Fine Australian Merino',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#e8dfd3', '#526658', '#1c1917'],
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    desc: 'Relaxed drop-shoulder ribbed crewneck knitted for effortless three-season layering.'
  },
  {
    id: 5,
    slug: 'atelier-silk-crossbody',
    name: 'Atelier Silk Crossbody',
    category: 'Bags',
    price: 165,
    sku: 'VLR-0405',
    rating: 4.9,
    fabric: 'Full-Grain Calfskin & Raw Silk',
    sizes: ['One Size'],
    colors: ['#c2593f', '#1c1917', '#d6c7b2'],
    img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    desc: 'Structured evening carry with concealed magnetic closure and adjustable calfskin strap.'
  },
  {
    id: 6,
    slug: 'monolith-leather-weekender',
    name: 'Monolith Leather Weekender',
    category: 'Bags',
    price: 290,
    sku: 'VLR-0406',
    rating: 5.0,
    fabric: 'Vegetable-Tanned Full-Grain Leather',
    sizes: ['One Size'],
    colors: ['#1c1917', '#7c5338'],
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    desc: 'Architectural 48-hour travel duffle with padded 16-inch laptop sleeve and brass feet.'
  },
  {
    id: 7,
    slug: 'belgian-linen-shirt',
    name: 'Belgian Linen Architectural Shirt',
    category: 'Tailoring',
    price: 155,
    sku: 'VLR-0407',
    rating: 4.8,
    fabric: '100% Heavyweight Belgian Linen',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#faf7f2', '#1c1917', '#526658'],
    img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
    desc: 'Crisp dropped-shoulder shirting with concealed placket and mother-of-pearl cuff buttons.'
  },
  {
    id: 8,
    slug: 'sienna-cashmere-scarf',
    name: 'Sienna Cashmere Scarf',
    category: 'Knitwear',
    price: 125,
    sku: 'VLR-0408',
    rating: 4.9,
    fabric: '100% Brushed Scottish Cashmere',
    sizes: ['One Size'],
    colors: ['#c2593f', '#e8dfd3'],
    img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=80',
    desc: 'Generously proportioned brushed cashmere wrap with hand-rolled selvedge edges.'
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
