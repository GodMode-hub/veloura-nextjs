'use client';

import Link from 'next/link';
import { LOOKBOOK_SETS, products, type Product } from '@/lib/products';
import { useCart } from '@/components/CartProvider';

export default function LookbookPage() {
  const { addBundleToCart, addToCart } = useCart();

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-5 py-10 space-y-12">
      <section className="bg-[#1c1917] text-[#faf7f2] rounded-3xl p-6 sm:p-10 grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7">
          <span className="font-mono text-[11px] text-amber-400 uppercase tracking-[0.16em]">AW26 EDITORIAL CAMPAIGN</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold mt-3 mb-4 leading-tight">
            The Sunlit Brutalism Lookbook.
          </h1>
          <p className="text-sm text-[#d6cec3] max-w-lg leading-relaxed mb-6">
            Photographed across Milan and Kyoto. Each numbered ensemble pairs Japanese boiled wool, Italian tailoring, and vegetable-tanned Tuscan leather. Add any complete look to your Atelier Bag in one click.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="bg-[#c2593f] text-white text-xs font-semibold px-5 py-3 rounded-full hover:opacity-95">
              &larr; Shop Full Catalog (16)
            </Link>
            <Link href="/atelier" className="border border-white/25 text-white text-xs font-semibold px-5 py-3 rounded-full hover:border-amber-400">
              Explore Mill Provenance &rarr;
            </Link>
          </div>
        </div>
        <div className="md:col-span-5 rounded-2xl overflow-hidden border border-white/15 h-64">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
            alt="VELOURA AW26 Lookbook"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="space-y-8">
        {LOOKBOOK_SETS.map((set, index) => {
          const setItems = set.productIds
            .map((id) => products.find((p) => p.id === id))
            .filter(Boolean) as Product[];
          const totalLook = setItems.reduce((sum, item) => sum + item.price, 0);

          return (
            <article key={set.id} className="bg-white border border-[#e2d9cb] rounded-3xl overflow-hidden grid lg:grid-cols-12">
              <div className={`lg:col-span-5 relative min-h-[280px] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img src={set.img} alt={set.title} className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-[#1c1917]/90 text-amber-300 font-mono text-[10px] px-3 py-1 rounded-full">
                  {set.season}
                </span>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold">{set.title}</h2>
                  <p className="text-xs font-semibold text-[#c2593f] mt-1 mb-3">{set.subtitle}</p>
                  <p className="text-sm text-[#6b635b] leading-relaxed mb-6">{set.story}</p>

                  <div className="divide-y divide-[#e2d9cb] border-t border-b border-[#e2d9cb]">
                    {setItems.map((item) => (
                      <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={item.img} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                          <div className="min-w-0">
                            <Link href={`/products/${item.slug}`} className="font-semibold text-sm hover:text-[#c2593f] block truncate">
                              {item.name}
                            </Link>
                            <div className="text-[11px] text-[#6b635b]">{item.fabric}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-xs font-bold">${item.price}</span>
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="text-[11px] font-semibold border border-[#e2d9cb] hover:border-[#1c1917] px-2.5 py-1 rounded-lg"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#6b635b]">Stack with code <strong className="text-[#1c1917] font-mono">VELOURA10</strong> for 10% off</span>
                  <button
                    type="button"
                    onClick={() => addBundleToCart(setItems, set.title)}
                    className="bg-[#1c1917] hover:bg-[#c2593f] text-white text-xs font-semibold px-6 py-3 rounded-xl transition"
                  >
                    Add Complete Look (${totalLook}) &rarr;
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
