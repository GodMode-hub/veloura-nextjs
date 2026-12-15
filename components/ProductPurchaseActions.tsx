'use client';

import { useState } from 'react';
import type { Product } from '@/lib/products';
import { useCart } from '@/components/CartProvider';

export default function ProductPurchaseActions({ product }: { product: Product }) {
  const { addToCart, setBagOpen } = useCart();
  const [size, setSize] = useState(product.sizes[0]);

  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs font-semibold mb-2">Select Size</div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                size === s ? 'bg-[#1c1917] text-white border-[#1c1917]' : 'bg-white border-[#e2d9cb] hover:border-[#1c1917]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => { addToCart(product, size); setBagOpen(true); }}
          className="flex-1 bg-[#c2593f] text-white font-semibold py-3 px-5 rounded-xl text-sm hover:opacity-95"
        >
          Add to Bag &mdash; ${product.price}
        </button>
      </div>
    </div>
  );
}
