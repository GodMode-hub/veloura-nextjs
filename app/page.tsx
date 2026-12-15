import StorefrontClient from '@/components/StorefrontClient';
import { products, SITE_URL } from '@/lib/products';

export default function HomePage() {
  const storeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    name: 'VELOURA Atelier',
    url: SITE_URL,
    description: 'Luxury streetwear and editorial outerwear eCommerce storefront.'
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
      <StorefrontClient initialProducts={products} />
    </>
  );
}
