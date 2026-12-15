import type { Metadata } from 'next';
import Link from 'next/link';
import { CLIENT_REVIEWS } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Atelier Craftsmanship & Provenance',
  description: 'Traceable heritage mills in Bishu, Biella, Hawick, and Tuscany behind every VELOURA garment.'
};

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
  },
  {
    code: 'MILL 04 / HAWICK, SCOTLAND',
    title: '7-Gauge Merino & Cashmere',
    desc: 'Spun from extra-fine Inner Mongolian cashmere and Australian merino, washed in soft Scottish river water for a dense, pill-resistant handfeel.'
  }
];

export default function AtelierPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-5 py-10 space-y-14">
      <section className="bg-[#1c1917] text-[#faf7f2] rounded-3xl p-6 sm:p-10">
        <span className="font-mono text-[11px] text-amber-400 uppercase tracking-[0.16em]">ATELIER PROVENANCE</span>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold mt-3 mb-4">
          Traceable Materials, Zero Compromise.
        </h1>
        <p className="text-sm text-[#d6cec3] max-w-2xl leading-relaxed mb-8">
          Every VELOURA garment carries an internal numbered batch label tracing its exact weaving mill, tannery, and finishing atelier. No synthetic blends, no inflated retail markups.
        </p>

        <div className="grid md:grid-cols-2 gap-5">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.code} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="font-mono text-[10px] text-amber-400 tracking-widest mb-2">{pillar.code}</div>
              <h2 className="font-serif text-2xl font-semibold mb-2">{pillar.title}</h2>
              <p className="text-xs text-[#d6cec3] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-[11px] text-[#c2593f] uppercase tracking-[0.16em]">CLIENT JOURNAL</span>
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

        <div className="mt-8 text-center">
          <Link href="/" className="inline-block bg-[#1c1917] hover:bg-[#c2593f] text-white text-xs font-semibold px-6 py-3 rounded-full transition">
            Explore Collection 04 &rarr;
          </Link>
        </div>
      </section>
    </main>
  );
}
