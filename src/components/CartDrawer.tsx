import React, { useState } from 'react';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/products';
import { CartItem, Product } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  products: Product[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onSaveForLater: (index: number) => void;
  onProceedToCheckout: () => void;
}

export function calculateTotals(
  cartItems: CartItem[],
  products: Product[],
  promoCode: string
) {
  let subtotal = 0;
  let mrpTotal = 0;

  for (const item of cartItems) {
    const prod = products.find((p) => p.id === item.productId);
    if (!prod) continue;
    subtotal += prod.price * item.quantity;
    mrpTotal += prod.mrp * item.quantity;
  }

  let promoDiscount = 0;
  const normalizedCode = promoCode.trim().toUpperCase();
  if (normalizedCode === 'FIRST10' && subtotal > 0) {
    promoDiscount = Math.round(subtotal * 0.1);
  } else if (normalizedCode === 'VELO200' && subtotal >= 2000) {
    promoDiscount = 200;
  }

  const afterPromo = Math.max(0, subtotal - promoDiscount);
  const deliveryFee = afterPromo === 0 || afterPromo >= 999 ? 0 : 79;
  const total = afterPromo + deliveryFee;

  return {
    subtotal,
    mrpTotal,
    productSavings: Math.max(0, mrpTotal - subtotal),
    promoDiscount,
    deliveryFee,
    total,
  };
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  products,
  promoCode,
  onApplyPromo,
  onUpdateQuantity,
  onRemoveItem,
  onSaveForLater,
  onProceedToCheckout,
}) => {
  const [codeInput, setCodeInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const totals = calculateTotals(cartItems, products, promoCode);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoFeedback(null);
      return;
    }
    if (cleaned === 'FIRST10') {
      onApplyPromo('FIRST10');
      setPromoFeedback('Applied FIRST10 for 10% instant discount.');
    } else if (cleaned === 'VELO200') {
      if (totals.subtotal >= 2000) {
        onApplyPromo('VELO200');
        setPromoFeedback('Applied VELO200 for ₹200 off.');
      } else {
        setPromoFeedback('VELO200 requires a minimum subtotal of ₹2,000.');
      }
    } else {
      setPromoFeedback('Invalid code. Try FIRST10 or VELO200.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-900 tabular-nums">
              Shopping Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-slate-400" aria-hidden="true" />
              </div>
              <p className="font-display text-base font-bold text-slate-900">Your bag is empty</p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Explore apparel, sneakers, and electronics to add items to your shopping bag.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Free delivery progress */}
              <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
                {totals.deliveryFee === 0 ? (
                  <span className="font-medium text-emerald-700">
                    Your order qualifies for Free Express Delivery.
                  </span>
                ) : (
                  <span className="tabular-nums">
                    Add <strong>{formatINR(999 - (totals.subtotal - totals.promoDiscount))}</strong> more for Free Delivery.
                  </span>
                )}
              </div>

              {cartItems.map((item, idx) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;

                return (
                  <div
                    key={`${item.productId}-${item.selectedVariant}-${item.selectedColor}`}
                    className="p-3.5 border border-slate-200 rounded-xl bg-white flex gap-3.5"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F4F5F7] shrink-0">
                      <ProductMedia
                        image={product.image}
                        svgVariant={product.svgVariant}
                        name={product.name}
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                          {product.brand}
                        </p>
                        <h3 className="text-sm font-semibold text-slate-900 truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.selectedColor} · {item.selectedVariant}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          {formatINR(product.price * item.quantity)}
                        </span>

                        {/* Quantity Steppers */}
                        <div className="inline-flex items-center border border-slate-200 rounded-lg">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(idx, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-l-lg"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(idx, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-r-lg"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-100 flex items-center gap-4 text-[11px] font-medium text-slate-500">
                        <button
                          type="button"
                          onClick={() => onSaveForLater(idx)}
                          className="inline-flex items-center gap-1 hover:text-[#C2410C] transition-colors"
                        >
                          <Heart className="w-3 h-3" aria-hidden="true" />
                          <span>Save for later</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          className="inline-flex items-center gap-1 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Promo Code Box */}
              <form onSubmit={handlePromoSubmit} className="pt-2 space-y-2">
                <label className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                  <span>Promo Code (try FIRST10 or VELO200)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 px-3 py-2 text-xs font-mono uppercase bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-[#C2410C] bg-white border border-slate-200 hover:border-[#C2410C] rounded-lg transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="text-[11px] text-slate-600">{promoFeedback}</p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer Price Summary & Checkout Action */}
        {cartItems.length > 0 && (
          <div className="border-t border-slate-200 p-5 bg-slate-50 space-y-4">
            <div className="space-y-1.5 text-xs tabular-nums">
              <div className="flex justify-between text-slate-600">
                <span>Item Subtotal</span>
                <span>{formatINR(totals.subtotal)}</span>
              </div>
              {totals.productSavings > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Catalog Savings</span>
                  <span>−{formatINR(totals.productSavings)}</span>
                </div>
              )}
              {totals.promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo ({promoCode})</span>
                  <span>−{formatINR(totals.promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charges</span>
                <span className={totals.deliveryFee === 0 ? 'text-emerald-700 font-medium' : ''}>
                  {totals.deliveryFee === 0 ? 'FREE' : formatINR(totals.deliveryFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-slate-900">
                <span>Total Payable</span>
                <span>{formatINR(totals.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#FB641B] hover:bg-[#E55712] rounded-xl transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
