import React from 'react';
import { Category } from '../types/store';

interface FooterProps {
  onSelectCategory: (cat: Category) => void;
  onSelectOrders: () => void;
}

const FOOTER_CATEGORIES: Category[] = [
  'Phones',
  'Laptops',
  'Dresses & Clothes',
  'Shoes',
  'Watches',
  'Jewellery',
  'Bags',
  'Audio & Tech',
];

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onSelectOrders }) => {
  return (
    <footer className="bg-[#1C1917] text-stone-300 border-t border-orange-950/40 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <p className="font-display text-lg font-extrabold text-white tracking-tight">VeloKart</p>
          <p className="text-xs text-stone-400 leading-relaxed max-w-xs">
            Multi-category marketplace for smartphones, laptops, dresses, shoes, watches, jewellery, and bags with doorstep delivery across India.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
            Departments
          </h3>
          <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
            {FOOTER_CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-orange-400 transition-colors text-left"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
            Customer Care
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                type="button"
                onClick={onSelectOrders}
                className="hover:text-orange-400 transition-colors"
              >
                Track Orders &amp; Returns
              </button>
            </li>
            <li className="text-stone-400">7-Day Easy Replacement Policy</li>
            <li className="text-stone-400">GST Billing &amp; Brand Warranty</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
            Accepted Payments
          </h3>
          <p className="text-xs text-stone-400 leading-relaxed">
            Cash on Delivery (COD) · UPI Instant (GPay, PhonePe, Paytm) · Visa, Mastercard &amp; RuPay Cards
          </p>
          <p className="text-xs text-orange-300/80 mt-3 font-mono">
            Promo codes: FIRST10 · VELO200
          </p>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
          <span>© 2026 VeloKart Commerce Pvt. Ltd. All rights reserved.</span>
          <span>Prices inclusive of applicable taxes in INR (₹)</span>
        </div>
      </div>
    </footer>
  );
};
