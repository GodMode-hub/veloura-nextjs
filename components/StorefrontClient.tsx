'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ATELIER_FAQS,
  CLIENT_REVIEWS,
  LOOKBOOK_SETS,
  type Product
} from '@/lib/products';
import { useCart } from '@/components/CartProvider';

const CATEGORIES = ['All', 'Outerwear', 'Tailoring', 'Knitwear', 'Bags', 'Footwear'] as const;

const FEATURED_COLLECTIONS = [
  {
    title: 'Architectural Outerwear',
    subtitle: '480gsm Japanese wool & gabardine',
    category: 'Outerwear',
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Biella Tailoring',
    subtitle: 'Super 130s wool & Belgian linen',
    category: 'Tailoring',
    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Scottish Knitwear',
    subtitle: '7-gauge merino & brushed cashmere',
    category: 'Knitwear',
    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Leather & Footwear',
    subtitle: 'Tuscan calfskin & Goodyear welts',
    category: 'Footwear',
    img: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=700&q=80'
  }
];

const CRAFT_PILLARS = [
  {
    code: 'MILL 01 / BISHU, JAPAN',
    title: '480gsm Boiled Wool',
    desc: 'Woven on vintage shuttle looms in Aichi Prefecture and slow-milled in mineral spring water for an architectural drape that holds its shoulder line for decades.'
  },
  {
    code: 'MILL 02 / BIELLA, ITALY',
    title: 'Super 130s Virgin Wool',
    desc: 'Breathable high-twist tropical wool spun in the Italian Alps. Naturally crease-resistant for 14-hour flights while maintaining a razor-clean trouser pleat.'
  },
  {
    code: 'ATELIER 03 / TUSCANY & MARCHE',
    title: 'Vegetable-Tanned Leather',
    desc: 'Full-grain hides drum-dyed with chestnut and mimosa bark tannins — zero chrome, zero synthetic topcoat, developing a rich custom patina with every mile.'
  }
];

export default function StorefrontClient({ initialProducts }: { initialProducts: Product[] }) {
  const { addToCart, addBundleToCart, wishlist, toggleWish, notify } = useCart();
  const [category, setCategory] = useState<string>('All');
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc' | 'rating'>('featured');
  const [quickProduct, setQuickProduct] = useState<Product | null>(null);
  const [quickSize, setQuickSize] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [vipEmail, setVipEmail] = useState('');

  const filtered = useMemo(() => {
    let list = initialProducts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchSaved = !onlySaved || wishlist.includes(p.id);
      const q = query.trim().toLowerCase();
      const matchQ =
        !q || `${p.name} ${p.category} ${p.fabric} ${p.origin} ${p.desc}`.toLowerCase().includes(q);
      return matchCat && matchSaved && matchQ;
    });
    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    return list;
  }, [initialProducts, category, onlySaved, wishlist, query, sort]);

  function openQuickView(p: Product) {
    setQuickProduct(p);
    setQuickSize(p.sizes[0]);
  }

  function jumpToCategory(cat: string) {
    setCategory(cat);
    setOnlySaved(false);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleVipJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    notify(`VIP invite sent to ${vipEmail.trim()} — use code VELOURA10`);
    setVipEmail('');
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-5 py-8 space-y-16">
      {/* 1. EDITORIAL HERO + TRUST METRICS */}
      <section>
        <div className="grid md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-7 bg-[#efe8dd] border border-[#e2d9cb] rounded-3xl p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-block font-mono text-[11px] font-semibold tracking-[0.16em] text-[#c2593f] bg-white/80 px-3 py-1 rounded-full border border-[#e2d9cb]">
                04 / AUTUMN–WINTER EDITION &bull; 16 NUMBERED PIECES
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.06] mt-4 mb-4">
                Sculpted Silhouettes for <em>Sunlit</em> Architecture.
              </h1>
              <p className="text-sm text-[#6b635b] max-w-lg leading-relaxed mb-6">
                Minimalist luxury wardrobe milled in Japan, Italy, and Scotland. Engineered as a production Next.js 15 App Router storefront with static product routes, JSON-LD SEO, live faceted filtering, Lookbook bundles, and persistent checkout.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#catalog" className="bg-[#c2593f] hover:opacity-95 text-white text-xs font-semibold px-5 py-3 rounded-full transition">
                Shop Collection ({initialProducts.length}) &darr;
              </a>
              <Link href="/lookbook" className="bg-[#1c1917] text-white text-xs font-semibold px-5 py-3 rounded-full hover:opacity-90 transition">
                View Editorial Lookbook &rarr;
              </Link>
              <Link href="/products/travertine-wool-overcoat" className="bg-white border border-[#e2d9cb] text-xs font-semibold px-5 py-3 rounded-full hover:border-[#c2593f] transition">
                Hero Overcoat &rarr;
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#e2d9cb] min-h-[280px] relative">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
              alt="VELOURA Editorial Lookbook"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#1c1917]/85 backdrop-blur-md text-white rounded-2xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] text-amber-400 tracking-widest">CAMPAIGN HIGHLIGHT</div>
                <div className="font-serif text-sm font-semibold">Travertine Wool Overcoat</div>
              </div>
              <Link href="/products/travertine-wool-overcoat" className="bg-white text-[#1c1917] text-[11px] font-bold px-3 py-1.5 rounded-full shrink-0">
                $340 &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* TRUST / VALUE PROPOSITION BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          {[
            { k: 'Complimentary Express', v: 'Free DHL worldwide over $250' },
            { k: 'Heritage Mills', v: 'Bishu, Biella, Hawick & Tuscany' },
            { k: '30-Day Exchanges', v: 'Instant size swap & prepaid return' },
            { k: '4.9 / 5.0 Client Score', v: 'Verified across 540+ atelier orders' }
          ].map((b) => (
            <div key={b.k} className="bg-white border border-[#e2d9cb] rounded-2xl px-4 py-3.5">
              <div className="text-xs font-bold text-[#1c1917]">{b.k}</div>
              <div className="text-[11px] text-[#6b635b] mt-0.5">{b.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS GRID */}
      <section id="collections" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">01 / CURATED CHAPTERS</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">Shop by Atelier Chapter</h2>
          </div>
          <button
            type="button"
            onClick={() => jumpToCategory('All')}
            className="text-xs font-semibold text-[#c2593f] border border-[#e2d9cb] bg-white px-4 py-2 rounded-full hover:border-[#c2593f]"
          >
            View All {initialProducts.length} Pieces &rarr;
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.title}
              type="button"
              onClick={() => jumpToCategory(col.category)}
              className="group relative h-52 rounded-2xl overflow-hidden border border-[#e2d9cb] text-left"
            >
              <img src={col.img} alt={col.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 flex flex-col justify-end text-white">
                <span className="font-mono text-[10px] text-amber-300 uppercase tracking-wider">{col.category}</span>
                <div className="font-serif text-lg font-semibold leading-tight mt-0.5">{col.title}</div>
                <div className="text-[11px] text-white/80 mt-0.5">{col.subtitle}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE CATALOG */}
      <section id="catalog" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">02 / COLLECTION 04 CATALOG</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
              Ready-to-Wear &amp; Objects <span className="text-base font-normal text-[#6b635b]">({filtered.length} shown)</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOnlySaved((v) => !v)}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
              onlySaved ? 'bg-[#c2593f] text-white border-[#c2593f]' : 'bg-white text-[#1c1917] border-[#e2d9cb] hover:border-[#c2593f]'
            }`}
          >
            {onlySaved ? `Showing Saved (${wishlist.length})` : `Filter Saved (${wishlist.length})`}
          </button>
        </div>

        {/* FILTER & SEARCH CONTROLS */}
        <div className="bg-white border border-[#e2d9cb] rounded-2xl p-3.5 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                  category === c ? 'bg-[#1c1917] text-white border-[#1c1917]' : 'bg-[#faf7f2] text-[#6b635b] border-[#e2d9cb] hover:border-[#1c1917]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search wool, silk, Italy, boots..."
              className="flex-1 sm:w-60 bg-[#faf7f2] border border-[#e2d9cb] rounded-full px-4 py-1.5 text-xs outline-none focus:border-[#c2593f]"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as 'featured' | 'asc' | 'desc' | 'rating')}
              className="bg-[#faf7f2] border border-[#e2d9cb] rounded-full px-3 py-1.5 text-xs outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-[#e2d9cb] rounded-2xl p-12 text-center">
            <p className="font-serif text-xl font-semibold mb-2">No pieces match your filters.</p>
            <p className="text-xs text-[#6b635b] mb-4">Try clearing your search query or switching back to All categories.</p>
            <button
              type="button"
              onClick={() => { setCategory('All'); setQuery(''); setOnlySaved(false); }}
              className="bg-[#1c1917] text-white text-xs font-semibold px-5 py-2.5 rounded-full"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((p) => {
              const saved = wishlist.includes(p.id);
              return (
                <article key={p.id} className="bg-white border border-[#e2d9cb] rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition">
                  <div className="relative h-56 overflow-hidden bg-[#efe8dd]">
                    <Link href={`/products/${p.slug}`} className="block w-full h-full">
                      <img src={p.img} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                    </Link>
                    {p.badge && (
                      <span className="absolute top-3 left-3 bg-[#1c1917]/90 text-[#faf7f2] font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wider">
                        {p.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleWish(p.id)}
                      aria-label="Toggle wishlist"
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 grid place-items-center text-sm shadow ${saved ? 'text-[#c2593f]' : 'text-[#6b635b]'}`}
                    >
                      {saved ? '♥' : '♡'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openQuickView(p)}
                      className="absolute bottom-3 right-3 bg-white/95 hover:bg-[#1c1917] hover:text-white text-[#1c1917] text-[11px] font-semibold px-3 py-1 rounded-full shadow transition"
                    >
                      Quick View
                    </button>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <span className="font-mono text-[10px] text-[#c2593f] uppercase">{p.category}</span>
                      <div className="flex items-center gap-1.5">
                        {p.compareAt && <span className="text-[11px] text-[#6b635b] line-through">${p.compareAt}</span>}
                        <span className="font-semibold text-sm">${p.price}</span>
                      </div>
                    </div>
                    <Link href={`/products/${p.slug}`} className="font-serif text-lg font-semibold leading-snug hover:text-[#c2593f]">
                      {p.name}
                    </Link>
                    <p className="text-xs text-[#6b635b] mt-1 mb-2 flex-1">{p.fabric}</p>
                    <div className="flex items-center justify-between text-[11px] text-[#6b635b] mb-3">
                      <div className="flex items-center gap-1">
                        {p.colors.map((hex) => (
                          <span key={hex} className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: hex }} />
                        ))}
                      </div>
                      <span>&#9733; {p.rating} ({p.reviewCount})</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(p)}
                        className="flex-1 bg-[#1c1917] text-white text-xs font-semibold py-2 rounded-xl hover:bg-[#c2593f] transition"
                      >
                        Add to Bag
                      </button>
                      <Link href={`/products/${p.slug}`} className="px-3 py-2 text-xs font-semibold border border-[#e2d9cb] rounded-xl hover:border-[#1c1917]">
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. EDITORIAL LOOKBOOK — SHOP THE LOOK */}
      <section id="lookbook" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">03 / EDITORIAL LOOKBOOK</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">Shop Complete Runway Sets</h2>
          </div>
          <span className="text-xs text-[#6b635b]">Add an entire styled look in one click &bull; Stack with code <strong>VELOURA10</strong></span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {LOOKBOOK_SETS.map((set) => {
            const setItems = set.productIds
              .map((id) => initialProducts.find((p) => p.id === id))
              .filter(Boolean) as Product[];
            const totalLook = setItems.reduce((sum, item) => sum + item.price, 0);

            return (
              <div key={set.id} className="bg-white border border-[#e2d9cb] rounded-3xl overflow-hidden flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img src={set.img} alt={set.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-[#1c1917]/90 text-amber-300 font-mono text-[10px] px-3 py-1 rounded-full">
                    {set.season}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold">{set.title}</h3>
                    <p className="text-xs text-[#c2593f] font-medium mt-0.5 mb-2">{set.subtitle}</p>
                    <p className="text-xs text-[#6b635b] leading-relaxed mb-4">{set.story}</p>

                    <div className="space-y-2 border-t border-[#e2d9cb] pt-3 mb-4">
                      {setItems.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-xs">
                          <Link href={`/products/${item.slug}`} className="font-medium hover:text-[#c2593f] truncate pr-2">
                            {item.name}
                          </Link>
                          <span className="font-mono text-[#6b635b] shrink-0">${item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addBundleToCart(setItems, set.title)}
                    className="w-full bg-[#1c1917] hover:bg-[#c2593f] text-white text-xs font-semibold py-3 rounded-xl transition"
                  >
                    Add Complete Look (${totalLook}) &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. ATELIER CRAFTSMANSHIP & PROVENANCE */}
      <section id="atelier" className="scroll-mt-28 bg-[#1c1917] text-[#faf7f2] rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] text-amber-400 uppercase tracking-[0.16em]">04 / ATELIER PROVENANCE</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold mt-1">Traceable Materials, Zero Compromise.</h2>
          </div>
          <p className="text-xs text-[#c8bfb4] max-w-md">
            Every VELOURA garment carries an internal batch number linking back to the exact weaving mill, tannery, and finishing atelier.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.code} className="bg-white/5 border border-white/10 rounded-2xl p-5">
              <div className="font-mono text-[10px] text-amber-400 tracking-widest mb-2">{pillar.code}</div>
              <h3 className="font-serif text-xl font-semibold mb-2">{pillar.title}</h3>
              <p className="text-xs text-[#d6cec3] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. VERIFIED CLIENT REVIEWS */}
      <section id="reviews" className="scroll-mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">05 / CLIENT JOURNAL</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">Verified Wardrobe Reviews</h2>
          </div>
          <div className="bg-white border border-[#e2d9cb] rounded-full px-4 py-2 text-xs font-semibold">
            &#9733; 4.9 / 5.0 Average &bull; 540+ Verified Buyers
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLIENT_REVIEWS.map((rev) => (
            <article key={rev.id} className="bg-white border border-[#e2d9cb] rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#c2593f] font-bold">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <span className="text-[11px] text-[#6b635b]">{rev.date}</span>
                </div>
                <p className="text-xs text-[#1c1917] leading-relaxed mb-4">&ldquo;{rev.comment}&rdquo;</p>
              </div>
              <div className="border-t border-[#e2d9cb] pt-3 flex items-center justify-between text-[11px]">
                <div>
                  <div className="font-semibold text-[#1c1917]">{rev.author}</div>
                  <div className="text-[#6b635b]">{rev.location}</div>
                </div>
                <span className="bg-[#faf7f2] border border-[#e2d9cb] px-2.5 py-1 rounded-full text-[10px] font-medium text-[#6b635b]">
                  {rev.item}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE FAQ ACCORDION + VIP DROP SIGNUP */}
      <section id="faq" className="scroll-mt-28 grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">06 / CLIENT CARE</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 mb-5">Sizing, Shipping &amp; Atelier FAQ</h2>

          <div className="space-y-3">
            {ATELIER_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-white border border-[#e2d9cb] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm hover:bg-[#faf7f2] transition"
                  >
                    <span>{item.q}</span>
                    <span className="text-[#c2593f] text-lg leading-none">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-[#6b635b] leading-relaxed border-t border-[#e2d9cb]/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#efe8dd] border border-[#e2d9cb] rounded-3xl p-6 sm:p-8">
          <span className="font-mono text-[10px] text-[#c2593f] uppercase tracking-widest">PRIVATE CLIENT LIST</span>
          <h3 className="font-serif text-2xl font-bold mt-2 mb-2">Unlock 10% Off Drop 04</h3>
          <p className="text-xs text-[#6b635b] leading-relaxed mb-5">
            Join 14,000+ architects, designers, and collectors receiving private previews 48 hours before public release.
          </p>
          <form onSubmit={handleVipJoin} className="space-y-3">
            <input
              type="email"
              required
              value={vipEmail}
              onChange={(e) => setVipEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full bg-white border border-[#e2d9cb] rounded-xl px-4 py-3 text-xs outline-none focus:border-[#c2593f]"
            />
            <button type="submit" className="w-full bg-[#1c1917] hover:bg-[#c2593f] text-white text-xs font-semibold py-3 rounded-xl transition">
              Request Private Access &rarr;
            </button>
          </form>
          <p className="text-[11px] text-[#6b635b] mt-4">
            Instant code: <strong className="text-[#1c1917] font-mono">VELOURA10</strong> at bag or checkout.
          </p>
        </div>
      </section>

      {/* QUICK-VIEW MODAL */}
      {quickProduct && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4" onClick={() => setQuickProduct(null)}>
          <div className="bg-white border border-[#e2d9cb] rounded-3xl max-w-2xl w-full overflow-hidden grid sm:grid-cols-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="h-64 sm:h-auto bg-[#efe8dd]">
              <img src={quickProduct.img} alt={quickProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex justify-between items-start gap-2">
                  <span className="font-mono text-[10px] text-[#c2593f] uppercase">{quickProduct.category} &bull; {quickProduct.sku}</span>
                  <button type="button" onClick={() => setQuickProduct(null)} aria-label="Close quick view" className="text-xl text-[#6b635b] leading-none">&times;</button>
                </div>
                <h3 className="font-serif text-2xl font-bold mt-1">{quickProduct.name}</h3>
                <div className="text-lg font-bold mt-1 mb-2">${quickProduct.price}.00</div>
                <p className="text-xs text-[#6b635b] leading-relaxed mb-3">{quickProduct.desc}</p>
                <div className="text-[11px] text-[#6b635b] space-y-1 bg-[#faf7f2] border border-[#e2d9cb] rounded-xl p-3 mb-3">
                  <div><strong>Fabric:</strong> {quickProduct.fabric}</div>
                  <div><strong>Origin:</strong> {quickProduct.origin}</div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold mb-1.5">Select Size</div>
                  <div className="flex flex-wrap gap-1.5">
                    {quickProduct.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuickSize(s)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                          quickSize === s ? 'bg-[#1c1917] text-white border-[#1c1917]' : 'bg-white border-[#e2d9cb]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { addToCart(quickProduct, quickSize || quickProduct.sizes[0]); setQuickProduct(null); }}
                  className="flex-1 bg-[#c2593f] text-white text-xs font-semibold py-2.5 rounded-xl"
                >
                  Add to Bag — ${quickProduct.price}
                </button>
                <Link
                  href={`/products/${quickProduct.slug}`}
                  onClick={() => setQuickProduct(null)}
                  className="px-4 py-2.5 text-xs font-semibold border border-[#e2d9cb] rounded-xl"
                >
                  Full Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
