'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/products';
import { useCart } from '@/components/CartProvider';

const CATEGORIES = ['All', 'Outerwear', 'Tailoring', 'Knitwear', 'Bags'] as const;

export default function StorefrontClient({ initialProducts }: { initialProducts: Product[] }) {
  const { addToCart, wishlist, toggleWish } = useCart();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc'>('featured');

  const filtered = useMemo(() => {
    let list = initialProducts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQ = !q || `${p.name} ${p.category} ${p.fabric} ${p.desc}`.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [initialProducts, category, query, sort]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-5 py-8">
      {/* HERO */}
      <section className="grid md:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="md:col-span-7 bg-[#efe8dd] border border-[#e2d9cb] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#c2593f]">04 / AUTUMN–WINTER EDITION</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.06] mt-3 mb-4">
              Sculpted Silhouettes for <em>Sunlit</em> Architecture.
            </h1>
            <p className="text-sm text-[#6b635b] max-w-lg mb-6">
              Engineered with Next.js 15 App Router, TypeScript, Tailwind CSS, dynamic SSR/SSG product pages, JSON-LD structured data, and persistent checkout.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#catalog" className="bg-[#c2593f] text-white text-xs font-semibold px-5 py-3 rounded-full">
              Explore Collection (8) &darr;
            </a>
            <Link href="/products/travertine-wool-overcoat" className="bg-white border border-[#e2d9cb] text-xs font-semibold px-5 py-3 rounded-full hover:border-[#c2593f]">
              Inspect Hero Overcoat &rarr;
            </Link>
          </div>
        </div>
        <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#e2d9cb] min-h-[260px]">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
            alt="VELOURA Editorial Lookbook"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section id="catalog" className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                category === c ? 'bg-[#1c1917] text-white border-[#1c1917]' : 'bg-white text-[#6b635b] border-[#e2d9cb] hover:border-[#1c1917]'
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
            placeholder="Search garments or fabrics..."
            className="flex-1 sm:w-56 bg-white border border-[#e2d9cb] rounded-full px-4 py-1.5 text-xs outline-none focus:border-[#c2593f]"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'featured' | 'asc' | 'desc')}
            className="bg-white border border-[#e2d9cb] rounded-full px-3 py-1.5 text-xs outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((p) => {
          const saved = wishlist.includes(p.id);
          return (
            <article key={p.id} className="bg-white border border-[#e2d9cb] rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition">
              <div className="relative h-56 overflow-hidden bg-[#efe8dd]">
                <Link href={`/products/${p.slug}`} className="block w-full h-full">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleWish(p.id)}
                  aria-label="Toggle wishlist"
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 grid place-items-center text-sm ${saved ? 'text-[#c2593f]' : 'text-[#6b635b]'}`}
                >
                  {saved ? '♥' : '♡'}
                </button>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-start gap-2 mb-1">
                  <span className="font-mono text-[10px] text-[#c2593f] uppercase">{p.category}</span>
                  <span className="font-semibold text-sm">${p.price}</span>
                </div>
                <Link href={`/products/${p.slug}`} className="font-serif text-lg font-semibold leading-snug hover:text-[#c2593f]">
                  {p.name}
                </Link>
                <p className="text-xs text-[#6b635b] mt-1 mb-4 flex-1">{p.fabric}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(p)}
                    className="flex-1 bg-[#1c1917] text-white text-xs font-semibold py-2 rounded-xl hover:bg-[#c2593f] transition"
                  >
                    Add to Bag
                  </button>
                  <Link href={`/products/${p.slug}`} className="px-3 py-2 text-xs font-semibold border border-[#e2d9cb] rounded-xl hover:border-[#1c1917]">
                    View
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
