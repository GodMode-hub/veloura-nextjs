'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { products, type Product } from '@/lib/products';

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
  wishOpen: boolean;
  setWishOpen: (open: boolean) => void;
  addToCart: (product: Product, size?: string) => void;
  addBundleToCart: (items: Product[], label: string) => void;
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

const STORAGE_KEYS = {
  cart: 'veloura_next_cart',
  wishlist: 'veloura_next_wish'
} as const;

const FREE_SHIPPING_THRESHOLD = 250;

const NAV_PAGES = [
  { label: 'Shop', href: '/' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'Atelier', href: '/atelier' },
  { label: 'Client Care', href: '/faq' },
  { label: 'Checkout', href: '/checkout' }
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([1, 6]);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [toast, setToast] = useState('');
  const [footerEmail, setFooterEmail] = useState('');
  const [fromPortfolio, setFromPortfolio] = useState(false);

  // Hydrate persisted cart/wishlist on the client to prevent SSR hydration mismatches,
  // and detect portfolio launches via query param or sessionStorage.
  useEffect(() => {
    try {
      const c = localStorage.getItem('veloura_next_cart');
      const w = localStorage.getItem('veloura_next_wish');
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
      const params = new URLSearchParams(window.location.search);
      if (params.get('from') === 'portfolio' || sessionStorage.getItem('from_portfolio') === '1') {
        sessionStorage.setItem('from_portfolio', '1');
        setFromPortfolio(true);
      }
    } catch {
      // Ignore storage errors in restricted/private browser contexts
    }
  }, []);

  // Close the tab cleanly when opened via rel="opener" from the portfolio; otherwise fall back to normal navigation
  function handleBackToPortfolio(e: React.MouseEvent<HTMLAnchorElement>) {
    if (typeof window !== 'undefined' && window.opener && !window.opener.closed) {
      e.preventDefault();
      try { window.opener.focus(); } catch {}
      window.close();
    }
  }

  useEffect(() => {
    try { localStorage.setItem('veloura_next_cart', JSON.stringify(cart)); } catch {}
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem('veloura_next_wish', JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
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

  function addBundleToCart(items: Product[], label: string) {
    setCart((prev) => {
      const next = [...prev];
      items.forEach((product) => {
        const size = product.sizes[0];
        const idx = next.findIndex((i) => i.product.id === product.id && i.size === size);
        if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        else next.push({ product, size, qty: 1 });
      });
      return next;
    });
    notify(`Added ${label} (${items.length} pieces) to bag`);
    setBagOpen(true);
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
    setWishlist((prev) => {
      const exists = prev.includes(id);
      notify(exists ? 'Removed from Saved Atelier' : 'Saved to Atelier Wishlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  }

  // TODO: validate promo codes server-side via Next.js Server Action once Stripe/Medusa checkout is wired
  function applyPromo() {
    if (promo.trim().toUpperCase() === 'VELOURA10') {
      setDiscount(0.1);
      notify('VELOURA10 applied — 10% off!');
    } else {
      setDiscount(0);
      notify('Use code VELOURA10 for 10% off');
    }
  }

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!footerEmail.trim()) return;
    notify(`Subscribed ${footerEmail.trim()} to Drop 05 private access`);
    setFooterEmail('');
  }

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const total = Math.max(0, subtotal * (1 - discount));
  const totalCount = cart.reduce((s, i) => s + i.qty, 0);
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <Ctx.Provider
      value={{
        cart, wishlist, bagOpen, setBagOpen, wishOpen, setWishOpen,
        addToCart, addBundleToCart, updateQty, clearCart,
        toggleWish, promo, setPromo, discount, applyPromo,
        subtotal, total, totalCount, notify
      }}
    >
      <div className="bg-[#1c1917] text-[#faf7f2] text-[11px] tracking-[0.14em] text-center py-2 px-4 font-mono">
        DROP 04: TRAVERTINE ARCHIVE &bull; COMPLIMENTARY DHL EXPRESS $250+ &bull; CODE <strong className="text-amber-400">VELOURA10</strong> FOR 10% OFF
      </div>

      <header className="sticky top-0 z-30 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e2d9cb]">
        <div className="max-w-6xl mx-auto px-3 sm:px-5 py-3 flex items-center justify-between gap-2">
          <Link href="/" className="font-serif text-xl sm:text-2xl font-bold tracking-[0.08em] shrink-0">
            VELOURA <span className="hidden sm:inline font-mono text-[10px] text-[#c2593f] tracking-[0.18em]">ATELIER</span>
          </Link>

          <nav aria-label="Primary pages" className="hidden lg:flex items-center gap-1 bg-[#efe8dd]/75 p-1 rounded-full border border-[#e2d9cb]">
            {NAV_PAGES.map((s) => {
              const active = s.href === '/' ? pathname === '/' : pathname.startsWith(s.href);
              return (
                <Link
                  key={s.label}
                  href={s.href}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition ${
                    active ? 'bg-[#1c1917] text-white' : 'text-[#575049] hover:text-[#1c1917] hover:bg-white'
                  }`}
                >
                  {s.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {fromPortfolio && (
              <a
                href="https://david-ui-portfolio.vercel.app/"
                onClick={handleBackToPortfolio}
                className="whitespace-nowrap text-[11px] sm:text-xs font-semibold text-[#6b635b] hover:text-[#1c1917] hover:border-[#1c1917] px-2.5 sm:px-3 py-1.5 rounded-full border border-[#e2d9cb] transition"
              >
                &larr; Portfolio
              </a>
            )}
            <button
              type="button"
              onClick={() => setWishOpen(true)}
              aria-label="Open saved items"
              className="bg-white border border-[#e2d9cb] hover:border-[#c2593f] text-xs font-semibold px-3 py-1.5 sm:py-2 rounded-full inline-flex items-center gap-1.5 transition"
            >
              <span className="text-[#c2593f]">&hearts;</span>
              <span className="hidden sm:inline">Saved</span>
              <span className="text-[11px] font-bold">{wishlist.length}</span>
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="bg-[#1c1917] hover:bg-[#c2593f] text-[#faf7f2] text-xs font-semibold px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full inline-flex items-center gap-2 transition"
            >
              <span>Bag</span>
              <span className="bg-[#c2593f] text-white text-[11px] px-2 py-0.5 rounded-full">{totalCount}</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Page Nav Strip */}
        <div className="lg:hidden border-t border-[#e2d9cb]/70 bg-[#faf7f2]/95 overflow-x-auto">
          <div className="max-w-6xl mx-auto px-3 py-2 flex items-center gap-2 whitespace-nowrap">
            {NAV_PAGES.map((s) => {
              const active = s.href === '/' ? pathname === '/' : pathname.startsWith(s.href);
              return (
                <Link
                  key={s.label}
                  href={s.href}
                  className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${
                    active ? 'bg-[#1c1917] text-white border-[#1c1917]' : 'text-[#575049] bg-white border-[#e2d9cb]'
                  }`}
                >
                  {s.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {children}

      <footer className="border-t border-[#e2d9cb] bg-[#efe8dd]/70 mt-20">
        <div className="max-w-6xl mx-auto px-5 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          <div>
            <div className="font-serif text-xl font-bold tracking-[0.08em] mb-2">
              VELOURA <span className="font-mono text-[10px] text-[#c2593f]">ATELIER</span>
            </div>
            <p className="text-[#6b635b] leading-relaxed mb-4">
              Architectural ready-to-wear milled in Japan, Italy, and Scotland. Built with Next.js 15 App Router, TypeScript, Tailwind CSS, and JSON-LD SEO.
            </p>
            <div className="font-mono text-[10px] text-[#6b635b] uppercase tracking-wider">
              MILAN &bull; LONDON &bull; TOKYO &bull; LAGOS
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#1c1917] uppercase tracking-wider mb-3">Pages</h3>
            <ul className="space-y-2 text-[#6b635b]">
              {NAV_PAGES.map((s) => (
                <li key={s.label}><Link href={s.href} className="hover:text-[#1c1917]">{s.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1c1917] uppercase tracking-wider mb-3">Client Services</h3>
            <ul className="space-y-2 text-[#6b635b]">
              <li><Link href="/lookbook" className="hover:text-[#1c1917]">Runway Lookbook</Link></li>
              <li><Link href="/atelier" className="hover:text-[#1c1917]">Material Provenance</Link></li>
              <li><Link href="/faq" className="hover:text-[#1c1917]">Sizing &amp; Shipping FAQ</Link></li>
              <li><Link href="/sitemap.xml" className="hover:text-[#1c1917]">XML Sitemap (SEO)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1c1917] uppercase tracking-wider mb-3">Private Drop Access</h3>
            <p className="text-[#6b635b] mb-3">Receive early entry to Drop 05 numbered editions and archive sales.</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                required
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 min-w-0 bg-white border border-[#e2d9cb] rounded-lg px-3 py-2 text-xs outline-none focus:border-[#c2593f]"
              />
              <button type="submit" className="bg-[#1c1917] text-white font-semibold px-3.5 py-2 rounded-lg hover:bg-[#c2593f] transition">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#e2d9cb]">
          <div className="max-w-6xl mx-auto px-5 py-4 flex flex-wrap justify-between items-center gap-3 text-[11px] text-[#6b635b]">
            <span>&copy; 2026 VELOURA Atelier. All rights reserved.</span>
            <span>Visa &bull; Mastercard &bull; Apple Pay &bull; DHL Express Climate Neutral</span>
          </div>
        </div>
      </footer>

      {/* SAVED / WISHLIST DRAWER */}
      {wishOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={() => setWishOpen(false)}>
          <aside className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#e2d9cb]">
                <h2 className="font-serif text-2xl font-bold">Saved Pieces ({savedProducts.length})</h2>
                <button type="button" onClick={() => setWishOpen(false)} aria-label="Close saved drawer" className="text-2xl text-[#6b635b]">&times;</button>
              </div>
              {savedProducts.length === 0 ? (
                <p className="text-sm text-[#6b635b] py-12 text-center">No saved garments yet. Tap the heart icon on any piece to curate your wardrobe.</p>
              ) : (
                <div className="divide-y divide-[#e2d9cb] mt-3">
                  {savedProducts.map((p) => (
                    <div key={p.id} className="py-3.5 flex gap-3 items-center">
                      <img src={p.img} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${p.slug}`} onClick={() => setWishOpen(false)} className="font-semibold text-sm hover:text-[#c2593f] block truncate">
                          {p.name}
                        </Link>
                        <div className="text-xs text-[#6b635b]">${p.price} &bull; {p.fabric}</div>
                        <div className="flex gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => { addToCart(p); setWishOpen(false); setBagOpen(true); }}
                            className="bg-[#1c1917] text-white text-[11px] font-semibold px-3 py-1 rounded-lg"
                          >
                            Move to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWish(p.id)}
                            className="text-[11px] text-[#6b635b] hover:text-[#c2593f] px-2 py-1"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* BAG DRAWER */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={() => setBagOpen(false)}>
          <aside className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#e2d9cb]">
                <h2 className="font-serif text-2xl font-bold">Atelier Bag ({totalCount})</h2>
                <button type="button" onClick={() => setBagOpen(false)} aria-label="Close bag" className="text-2xl text-[#6b635b]">&times;</button>
              </div>
              {cart.length === 0 ? (
                <p className="text-sm text-[#6b635b] py-12 text-center">Your bag is empty. Add pieces from Collection 04 or a complete Lookbook set.</p>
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
                <div className="text-[11px] bg-[#faf7f2] border border-[#e2d9cb] rounded-lg px-3 py-2 text-[#6b635b]">
                  {total >= 250
                    ? 'Unlocked: Complimentary Global DHL Express Shipping'
                    : `Add $${(250 - total).toFixed(0)} more for complimentary DHL Express shipping`}
                </div>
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
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] pointer-events-none bg-[#1c1917] text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-xl whitespace-nowrap">
          {toast}
        </div>
      )}
    </Ctx.Provider>
  );
}
