'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';

export default function CheckoutPage() {
  const { cart, subtotal, discount, total, clearCart } = useCart();
  const [shipping, setShipping] = useState<'standard' | 'express'>('standard');
  const [orderRef, setOrderRef] = useState('');

  const shipFee = shipping === 'express' ? 25 : 0;
  const grandTotal = total + shipFee;

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    const ref = `VLR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    clearCart();
  }

  if (orderRef) {
    return (
      <main className="max-w-xl mx-auto px-5 py-16 text-center">
        <div className="bg-white border border-[#e2d9cb] rounded-3xl p-8 space-y-4">
          <div className="font-mono text-xs text-emerald-700 font-bold">ORDER CONFIRMED</div>
          <h1 className="font-serif text-3xl font-bold">Thank You for Your Order</h1>
          <p className="text-sm text-[#6b635b]">Order Reference: <strong className="text-[#1c1917]">{orderRef}</strong>. Dispatch details have been sent to your email.</p>
          <Link href="/" className="inline-block bg-[#1c1917] text-white text-xs font-semibold px-6 py-3 rounded-full">
            Continue Shopping &rarr;
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-5 py-8">
      <Link href="/" className="inline-block text-xs font-semibold text-[#c2593f] mb-5">&larr; Back to Storefront</Link>
      <h1 className="font-serif text-3xl font-bold mb-6">Express Checkout</h1>
      {cart.length === 0 ? (
        <div className="bg-white border border-[#e2d9cb] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#6b635b] mb-4">Your bag is currently empty.</p>
          <Link href="/" className="inline-block bg-[#1c1917] text-white text-xs font-semibold px-5 py-2.5 rounded-full">Browse Collection</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-12 gap-6 items-start">
          <form onSubmit={handlePlaceOrder} className="md:col-span-7 bg-white border border-[#e2d9cb] rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold text-base">Shipping Details</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="Full Name" className="border border-[#e2d9cb] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#c2593f]" />
              <input required type="email" placeholder="Email Address" className="border border-[#e2d9cb] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#c2593f]" />
            </div>
            <input required placeholder="Street Address" className="w-full border border-[#e2d9cb] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#c2593f]" />
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="City" className="border border-[#e2d9cb] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#c2593f]" />
              <input required placeholder="Country" className="border border-[#e2d9cb] rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#c2593f]" />
            </div>
            <div className="pt-2 space-y-2">
              <div className="text-xs font-semibold text-[#6b635b]">Delivery Speed</div>
              <div className="grid sm:grid-cols-2 gap-3">
                <button type="button" onClick={() => setShipping('standard')} className={`p-3 rounded-xl border text-left text-xs ${shipping === 'standard' ? 'border-[#c2593f] bg-[#faf7f2]' : 'border-[#e2d9cb]'}`}>
                  <strong>Standard Insured</strong><div className="text-[#6b635b]">3–5 days &bull; Free</div>
                </button>
                <button type="button" onClick={() => setShipping('express')} className={`p-3 rounded-xl border text-left text-xs ${shipping === 'express' ? 'border-[#c2593f] bg-[#faf7f2]' : 'border-[#e2d9cb]'}`}>
                  <strong>DHL Priority Express</strong><div className="text-[#6b635b]">1–2 days &bull; $25</div>
                </button>
              </div>
            </div>
            <button type="submit" className="w-full bg-[#c2593f] text-white font-semibold py-3 rounded-xl text-sm">
              Place Order &mdash; ${grandTotal.toFixed(2)}
            </button>
          </form>

          <aside className="md:col-span-5 bg-white border border-[#e2d9cb] rounded-2xl p-6 space-y-3">
            <h2 className="font-semibold text-base">Order Summary</h2>
            <div className="divide-y divide-[#e2d9cb]">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="py-2.5 flex justify-between gap-3 text-xs">
                  <span>{item.product.name} ({item.size}) &times; {item.qty}</span>
                  <strong>${item.product.price * item.qty}</strong>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-[#e2d9cb] space-y-1.5 text-xs">
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {discount > 0 && <div className="flex justify-between text-emerald-700"><span>Promo (10%)</span><span>-${(subtotal * discount).toFixed(2)}</span></div>}
              <div className="flex justify-between"><span>Shipping</span><span>{shipFee === 0 ? 'Free' : `$${shipFee}.00`}</span></div>
              <div className="flex justify-between text-sm font-bold pt-2 border-t border-[#e2d9cb]"><span>Total</span><span>${grandTotal.toFixed(2)}</span></div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
