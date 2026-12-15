'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/products';

export interface CartItem {
  product: Product;
  size: string;
  qty: number;
}

interface CartCtx {
  cart: CartItem[];
  wishlist: number[];
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  addToCart: (product: Product, size?: string) => void;
  updateQty: (index: number, delta: number) => void;
  clearCart: () => void;
  toggleWish: (id: number) => void;
  promo: string;
  setPromo: (code: string) => void;
  discount: number;
  applyPromo: () => void;
  subtotal: number;
  total: number;
  totalCount: number;
  notify: (msg: string) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([1]);
  const [bagOpen, setBagOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      const c = localStorage.getItem('veloura_next_cart');
      const w = localStorage.getItem('veloura_next_wish');
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem('veloura_next_cart', JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem('veloura_next_wish', JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);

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

  function clearCart() {
    setCart([]);
    setDiscount(0);
    setPromo('');
  }

  function toggleWish(id: number) {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function applyPromo() {
    if (promo.trim().toUpperCase() === 'VELOURA10') {
      setDiscount(0.1);
      notify('VELOURA10 applied — 10% off!');
    } else {
      setDiscount(0);
      notify('Use code VELOURA10 for 10% off');
    }
  }

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const total = Math.max(0, subtotal * (1 - discount));
  const totalCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <Ctx.Provider
      value={{
        cart, wishlist, bagOpen, setBagOpen, addToCart, updateQty, clearCart,
        toggleWish, promo, setPromo, discount, applyPromo, subtotal, total, totalCount, notify
      }}
    >
      <div className="bg-[#1c1917] text-[#faf7f2] text-[11px] tracking-[0.14em] text-center py-2 px-4 font-mono">
        DROP 04: TRAVERTINE ARCHIVE &bull; NEXT.JS 15 APP ROUTER &bull; CODE <strong className="text-amber-400">VELOURA10</strong> FOR 10% OFF
      </div>

      <header className="sticky top-0 z-30 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e2d9cb]">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="font-serif text-xl sm:text-2xl font-bold tracking-[0.08em]">
            VELOURA <span className="font-mono text-[10px] text-[#c2593f] tracking-[0.18em]">ATELIER</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="https://david-ui-portfolio.vercel.app/" className="text-xs font-semibold text-[#6b635b] hover:text-[#1c1917] px-3 py-1.5 rounded-full border border-[#e2d9cb]">
              &larr; Portfolio
            </a>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="bg-[#1c1917] text-[#faf7f2] text-xs font-semibold px-3.5 sm:px-4 py-2 rounded-full inline-flex items-center gap-2"
            >
              <span>Bag</span>
              <span className="bg-[#c2593f] text-white text-[11px] px-2 py-0.5 rounded-full">{totalCount}</span>
            </button>
          </div>
        </div>
      </header>

      {children}

      <footer className="border-t border-[#e2d9cb] bg-[#efe8dd]/60 mt-16">
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-wrap justify-between items-center gap-4 text-xs text-[#6b635b]">
          <span>&copy; 2026 VELOURA Atelier &bull; Built with Next.js 15 App Router, TypeScript &amp; Tailwind CSS</span>
          <div className="flex gap-4">
            <Link href="/sitemap.xml" className="hover:text-[#1c1917]">Sitemap</Link>
            <Link href="/checkout" className="hover:text-[#1c1917]">Checkout</Link>
            <a href="https://david-ui-portfolio.vercel.app/" className="text-[#c2593f] font-semibold">Portfolio</a>
          </div>
        </div>
      </footer>

      {bagOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={() => setBagOpen(false)}>
          <aside className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#e2d9cb]">
                <h2 className="font-serif text-2xl font-bold">Atelier Bag ({totalCount})</h2>
                <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" className="text-2xl text-[#6b635b]">&times;</button>
              </div>
              {cart.length === 0 ? (
                <p className="text-sm text-[#6b635b] py-12 text-center">Your bag is empty. Add pieces from Collection 04.</p>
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
                  <span className="text-[#6b635b]">Subtotal {discount > 0 ? '(10% off)' : ''}</span>
                  <strong className="text-base">${total.toFixed(2)}</strong>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setBagOpen(false)}
                  className="block w-full text-center bg-[#c2593f] text-white font-semibold py-3 rounded-xl text-sm hover:opacity-95"
                >
                  Proceed to Checkout &rarr;
                </Link>
              </div>
            )}
          </aside>
        </div>
      )}

      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] pointer-events-none bg-[#1c1917] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-xl">
          {toast}
        </div>
      )}
    </Ctx.Provider>
  );
}
