import React, { useState } from 'react';
import { CheckCircle2, CreditCard, Lock, Smartphone, Truck, X } from 'lucide-react';
import { formatINR } from '../data/products';
import { CartItem, Order, PaymentMethod, Product, ShippingAddress } from '../types/store';
import { calculateTotals } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  products: Product[];
  promoCode: string;
  onPlaceOrder: (shipping: ShippingAddress, paymentMethod: PaymentMethod) => Order;
  onViewOrders: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  products,
  promoCode,
  onPlaceOrder,
  onViewOrders,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const totals = calculateTotals(cartItems, products, promoCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    const cleanedPin = pincode.replace(/\D/g, '');

    if (!fullName.trim() || !address.trim() || !city.trim()) {
      setFormError('Please fill in your full name, street address, and city.');
      return;
    }
    if (cleanedPhone.length !== 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (cleanedPin.length !== 6) {
      setFormError('Please enter a valid 6-digit delivery PIN code.');
      return;
    }

    setFormError(null);
    const created = onPlaceOrder(
      {
        fullName: fullName.trim(),
        phone: cleanedPhone,
        address: address.trim(),
        city: city.trim(),
        pincode: cleanedPin,
      },
      paymentMethod
    );
    setConfirmedOrder(created);
  };

  const handleCloseAndReset = () => {
    setConfirmedOrder(null);
    setFormError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={handleCloseAndReset}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-900">
              {confirmedOrder ? 'Order Confirmation' : 'Secure Checkout'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close checkout"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4 p-5 bg-emerald-50 border border-emerald-200 rounded-xl">
              <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-bold text-slate-900">
                  Order #{confirmedOrder.id} Confirmed — Preparing Shipment
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  Estimated delivery by <strong>{confirmedOrder.estimatedDelivery}</strong> to{' '}
                  {confirmedOrder.shipping.city} ({confirmedOrder.shipping.pincode}).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 border border-slate-200 rounded-xl space-y-1">
                <p className="font-semibold text-slate-900 uppercase tracking-wider text-[11px]">
                  Delivering To
                </p>
                <p className="font-semibold text-slate-800 text-sm">
                  {confirmedOrder.shipping.fullName}
                </p>
                <p className="text-slate-600">{confirmedOrder.shipping.address}</p>
                <p className="text-slate-600">
                  {confirmedOrder.shipping.city} — {confirmedOrder.shipping.pincode}
                </p>
                <p className="text-slate-600 font-mono tabular-nums">
                  +91 {confirmedOrder.shipping.phone}
                </p>
              </div>

              <div className="p-4 border border-slate-200 rounded-xl space-y-1.5 tabular-nums">
                <p className="font-semibold text-slate-900 uppercase tracking-wider text-[11px]">
                  Payment &amp; Receipt
                </p>
                <div className="flex justify-between text-slate-600">
                  <span>Method</span>
                  <span className="font-semibold text-slate-900">
                    {confirmedOrder.paymentMethod === 'COD'
                      ? 'Cash on Delivery'
                      : confirmedOrder.paymentMethod === 'UPI'
                      ? 'UPI Instant'
                      : 'Credit / Debit Card'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Items ({confirmedOrder.items.reduce((a, i) => a + i.quantity, 0)})</span>
                  <span>{formatINR(confirmedOrder.subtotal)}</span>
                </div>
                {confirmedOrder.promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Promo ({confirmedOrder.promoCode})</span>
                    <span>−{formatINR(confirmedOrder.promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Delivery</span>
                  <span>
                    {confirmedOrder.deliveryFee === 0
                      ? 'FREE'
                      : formatINR(confirmedOrder.deliveryFee)}
                  </span>
                </div>
                <div className="pt-1.5 border-t border-slate-100 flex justify-between text-sm font-bold text-slate-900">
                  <span>Total Payable</span>
                  <span>{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  handleCloseAndReset();
                  onViewOrders();
                }}
                className="flex-1 px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-xl transition-colors"
              >
                Track in My Orders
              </button>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="flex-1 px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Delivery & Payment Details */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                  1. Delivery Details
                </h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#C2410C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        10-Digit Mobile Number
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9876543210"
                        className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#C2410C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      Street Address &amp; Landmark
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="42, 12th Main Road, Indiranagar"
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#C2410C]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Bengaluru"
                        className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#C2410C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        6-Digit PIN Code
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="560038"
                        className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#C2410C]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                  2. Payment Method
                </h3>
                <div className="space-y-2.5">
                  {[
                    {
                      id: 'COD' as PaymentMethod,
                      title: 'Cash on Delivery (COD)',
                      desc: 'Pay via cash or UPI QR at your doorstep',
                      icon: Truck,
                    },
                    {
                      id: 'UPI' as PaymentMethod,
                      title: 'UPI Instant (GPay / PhonePe / Paytm)',
                      desc: 'Zero surcharge instant bank transfer',
                      icon: Smartphone,
                    },
                    {
                      id: 'CARD' as PaymentMethod,
                      title: 'Credit / Debit Card',
                      desc: 'Visa, Mastercard, RuPay supported',
                      icon: CreditCard,
                    },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = paymentMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          active
                            ? 'border-[#C2410C] bg-[#C2410C]/5'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={active}
                          onChange={() => setPaymentMethod(opt.id)}
                          className="mt-1 accent-[#C2410C]"
                        />
                        <Icon className="w-4 h-4 text-[#C2410C] mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{opt.title}</p>
                          <p className="text-xs text-slate-500">{opt.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {formError && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3.5 py-2.5">
                  {formError}
                </p>
              )}
            </div>

            {/* Right: Itemized Order Summary */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Order Summary ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)
                </h3>

                <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                  {cartItems.map((item) => {
                    const prod = products.find((p) => p.id === item.productId);
                    if (!prod) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.selectedVariant}-${item.selectedColor}`}
                        className="flex justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800 truncate">{prod.name}</p>
                          <p className="text-slate-500">
                            {item.selectedColor} · {item.selectedVariant} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold text-slate-900 tabular-nums shrink-0">
                          {formatINR(prod.price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs tabular-nums">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>{formatINR(totals.subtotal)}</span>
                  </div>
                  {totals.promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Promo ({promoCode})</span>
                      <span>−{formatINR(totals.promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span className={totals.deliveryFee === 0 ? 'text-emerald-700 font-medium' : ''}>
                      {totals.deliveryFee === 0 ? 'FREE' : formatINR(totals.deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-bold text-slate-900">
                    <span>Total Payable</span>
                    <span>{formatINR(totals.total)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#FB641B] hover:bg-[#E55712] rounded-xl transition-colors"
              >
                Place Order · {formatINR(totals.total)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
