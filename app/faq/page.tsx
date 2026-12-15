'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ATELIER_FAQS } from '@/lib/products';
import { useCart } from '@/components/CartProvider';

export default function FaqPage() {
  const { notify } = useCart();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [vipEmail, setVipEmail] = useState('');

  function handleVipJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    notify(`VIP invite sent to ${vipEmail.trim()} — use code VELOURA10`);
    setVipEmail('');
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-5 py-10 space-y-12">
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">CLIENT CARE &amp; CONCIERGE</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-2 mb-3">Sizing, Shipping &amp; Atelier FAQ</h1>
          <p className="text-sm text-[#6b635b] mb-6">
            Everything you need to know about our architectural sizing, worldwide DHL Express delivery, and 30-day complimentary size exchanges.
          </p>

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

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#efe8dd] border border-[#e2d9cb] rounded-3xl p-6 sm:p-8">
            <span className="font-mono text-[10px] text-[#c2593f] uppercase tracking-widest">PRIVATE CLIENT LIST</span>
            <h2 className="font-serif text-2xl font-bold mt-2 mb-2">Unlock 10% Off Drop 04</h2>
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

          <div className="bg-white border border-[#e2d9cb] rounded-3xl p-6 text-xs space-y-2">
            <div className="font-bold text-sm">Need Personal Sizing Advice?</div>
            <p className="text-[#6b635b]">Our Milan &amp; London stylists respond within 2 hours with exact garment measurements.</p>
            <Link href="/lookbook" className="inline-block text-[#c2593f] font-semibold hover:underline pt-1">
              Browse Styled Runway Sets &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
