import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/products';
import { CartProvider } from '@/components/CartProvider';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'VELOURA — Luxury Streetwear & Editorial Atelier',
    template: '%s | VELOURA Atelier'
  },
  description: 'Next.js 15 App Router luxury streetwear & editorial eCommerce storefront featuring SSR product pages, technical SEO, structured data, and persistent cart checkout.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'VELOURA — Luxury Streetwear & Atelier',
    description: 'Small-batch architectural outerwear, tailoring, and leather goods crafted in numbered editions.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased overflow-x-hidden">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
