import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, products, SITE_URL } from '@/lib/products';
import ProductPurchaseActions from '@/components/ProductPurchaseActions';

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Not Found' };
  return {
    title: product.name,
    description: `${product.name} — ${product.fabric}. ${product.desc}`,
    alternates: { canonical: `${SITE_URL}/products/${product.slug}` },
    openGraph: { title: `${product.name} | VELOURA`, description: product.desc, images: [product.img] }
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.img,
    description: product.desc,
    sku: product.sku,
    offers: { '@type': 'Offer', priceCurrency: 'USD', price: product.price, availability: 'https://schema.org/InStock' }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-5 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/" className="inline-block text-xs font-semibold text-[#c2593f] mb-5">&larr; Back to Collection 04</Link>
      <div className="grid md:grid-cols-2 gap-8 bg-white border border-[#e2d9cb] rounded-3xl p-5 sm:p-8">
        <div className="rounded-2xl overflow-hidden bg-[#efe8dd] aspect-[4/4.5]">
          <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-[#c2593f] uppercase tracking-widest">{product.category} &bull; {product.sku}</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-2 mb-2">{product.name}</h1>
            <div className="text-2xl font-bold text-[#1c1917] mb-4">${product.price}.00</div>
            <p className="text-sm text-[#6b635b] leading-relaxed mb-5">{product.desc}</p>
            <div className="bg-[#faf7f2] border border-[#e2d9cb] rounded-xl p-4 text-xs space-y-1.5">
              <div><strong>Fabric:</strong> {product.fabric}</div>
              <div><strong>Origin:</strong> {product.origin}</div>
              <div><strong>Care:</strong> {product.care}</div>
              <div><strong>Rating:</strong> {product.rating} / 5.0 ({product.reviewCount} Verified Clients)</div>
              <div><strong>Dispatch:</strong> Complimentary global express shipping ($250+)</div>
            </div>
          </div>
          <ProductPurchaseActions product={product} />
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold mb-5">You May Also Like</h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {related.map((r) => (
            <Link key={r.id} href={`/products/${r.slug}`} className="bg-white border border-[#e2d9cb] rounded-2xl overflow-hidden hover:shadow-md transition">
              <img src={r.img} alt={r.name} className="w-full h-44 object-cover" />
              <div className="p-4">
                <div className="font-serif font-semibold">{r.name}</div>
                <div className="text-xs text-[#6b635b] mt-0.5">${r.price} &bull; {r.category}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
