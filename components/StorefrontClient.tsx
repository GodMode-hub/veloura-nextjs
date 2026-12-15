'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/products';

interface CartItem {
  product: Product;
  size: string;
  qty: number;
}

const CATEGORIES = ['All', 'Outerwear', 'Tailoring', 'Knitwear', 'Bags'] as const;

export default function StorefrontClient({ initialProducts }: { initialProducts: Product[] }) {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc'>('featured');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('veloura_next_cart');
      if (saved) setCart(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('veloura_next_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  }

  function addToCart(product: Product, size = product.sizes[0]) {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, size, qty: 1 }];
    });
    notify(`Added ${product.name} (${size}) to bag`);
  }

  function updateQty(index: number, delta: number) {
    setCart((prev) => {
      const next = [...prev];
      const q = next[index].qty + delta;
      if (q <= 0) next.splice(index, 1);
      else next[index] = { ...next[index], qty: q };
      return next;
    });
  }

  function applyPromo() {
    if (promo.trim().toUpperCase() === 'VELOURA10') {
      setDiscount(0.1);
      notify('VELOURA10 applied — 10% off!');
    } else {
      setDiscount(0);
      notify('Try code VELOURA10 for 10% off');
    }
  }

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

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const total = Math.max(0, subtotal * (1 - discount));
  const totalCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917]">
      <div className="bg-[#1c1917] text-[#faf7f2] text-[11px] tracking-[0.14em] text-center py-2 px-4 font-mono">
        DROP 04: TRAVERTINE ARCHIVE &bull; NEXT.JS APP ROUTER STOREFRONT &bull; CODE <strong className="text-amber-400">VELOURA10</strong> FOR 10% OFF
      </div>

      <header className="sticky top-0 z-30 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e2d9cb]">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="font-serif text-2xl font-bold tracking-[0.08em]">
            VELOURA <span className="font-mono text-[10px] text-[#c2593f] tracking-[0.18em]">NEXT.JS</span>
          </Link>
          <div className="flex items-center gap-3">
            <a href="https://david-ui-portfolio.vercel.app/" className="text-xs font-semibold text-[#6b635b] hover:text-[#1c1917] px-3 py-1.5 rounded-full border border-[#e2d9cb]">
              &larr; Portfolio
            </a>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="bg-[#1c1917] text-[#faf7f2] text-xs font-semibold px-4 py-2 rounded-full inline-flex items-center gap-2"
            >
              <span>Atelier Bag</span>
              <span className="bg-[#c2593f] text-white text-[11px] px-2 py-0.5 rounded-full">{totalCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-8 pb-20">
        {/* HERO */}
        <section className="grid md:grid-cols-12 gap-6 mb-10 items-stretch">
          <div className="md:col-span-7 bg-[#efe8dd] border border-[#e2d9cb] rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#c2593f]">04 / AUTUMN–WINTER EDITION</span>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-[1.04] mt-3 mb-4">
                Sculpted Silhouettes for <em>Sunlit</em> Architecture.
              </h1>
              <p className="text-sm text-[#6b635b] max-w-lg mb-6">
                Built with Next.js App Router, TypeScript, Tailwind CSS, dynamic product SSR routes, JSON-LD structured data, and persistent cart state.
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
          <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#e2d9cb] min-h-[280px] relative">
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
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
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
          {filtered.map((p) => (
            <article key={p.id} className="bg-white border border-[#e2d9cb] rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition">
              <Link href={`/products/${p.slug}`} className="block h-56 overflow-hidden bg-[#efe8dd]">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </Link>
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
                  <Link
                    href={`/products/${p.slug}`}
                    className="px-3 py-2 text-xs font-semibold border border-[#e2d9cb] rounded-xl hover:border-[#1c1917]"
                  >
                    View
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* CART DRAWER */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={() => setBagOpen(false)}>
          <aside className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#e2d9cb]">
                <h2 className="font-serif text-2xl font-bold">Atelier Bag ({totalCount})</h2>
                <button type="button" onClick={() => setBagOpen(false)} className="text-2xl text-[#6b635b]">&times;</button>
              </div>
              {cart.length === 0 ? (
                <p className="text-sm text-[#6b635b] py-10 text-center">Your bag is empty. Add pieces from Collection 04.</p>
              ) : (
                <div className="divide-y divide-[#e2d9cb] mt-3">
                  {cart.map((item, idx) => (
                    <div key={`${item.product.id}-${item.size}`} className="py-3 flex gap-3 items-center">
                      <img src={item.product.img} alt={item.product.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{item.product.name}</div>
                        <div className="text-xs text-[#6b635b]">Size: {item.size} &bull; ${item.product.price}</div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button type="button" onClick={() => updateQty(idx, -1)} className="w-6 h-6 rounded border border-[#e2d9cb] text-xs font-bold">-</button>
                          <span className="text-xs font-semibold">{item.qty}</span>
                          <button type="button" onClick={() => updateQty(idx, 1)} className="w-6 h-6 rounded border border-[#e2d9cb] text-xs font-bold">+</button>
                        </div>
                      </div>
                      <strong className="text-sm">${item.product.price * item.qty}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-[#e2d9cb] space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Promo code (VELOURA10)"
                    className="flex-1 border border-[#e2d9cb] rounded-lg px-3 py-2 text-xs"
                  />
                  <button type="button" onClick={applyPromo} className="bg-[#efe8dd] px-3 py-2 rounded-lg text-xs font-semibold">Apply</button>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#6b635b]">Total {discount > 0 ? '(10% off)' : ''}</span>
                  <strong className="text-base">${total.toFixed(2)}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutDone(true);
                    setCart([]);
                    notify('Order confirmed! Receipt dispatched.');
                  }}
                  className="w-full bg-[#c2593f] text-white font-semibold py-3 rounded-xl text-sm"
                >
                  Complete Express Checkout
                </button>
                {checkoutDone && <p className="text-xs text-emerald-700 font-semibold text-center">Order confirmed! Thank you for shopping VELOURA.</p>}
              </div>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1c1917] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
