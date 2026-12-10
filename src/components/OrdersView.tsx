import React from 'react';
import { ArrowLeft, Check, Package, RotateCcw, Truck } from 'lucide-react';
import { formatINR } from '../data/products';
import { Order, OrderStatus } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface OrdersViewProps {
  orders: Order[];
  onBackToShop: () => void;
  onAdvanceStatus: (orderId: string) => void;
  onBuyAgain: (productId: string) => void;
}

const STEPS: OrderStatus[] = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onBackToShop,
  onAdvanceStatus,
  onBuyAgain,
}) => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[70vh]">
      <div className="bg-white rounded-xl border border-orange-200/80 shadow-sm p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            My Orders
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Track active shipments, review payment receipts, or reorder past items.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-orange-50 border border-orange-200 hover:bg-orange-100 rounded-lg transition-colors self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Storefront</span>
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="mt-10 bg-white border border-slate-200 rounded-xl p-12 text-center">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Package className="w-6 h-6 text-slate-400" aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900">No orders placed yet</h2>
          <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
            Items you purchase will appear here with real-time delivery status and itemized receipts.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors"
          >
            Browse Catalog
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order) => {
            const currentIdx = STEPS.indexOf(order.status);

            return (
              <article
                key={order.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                {/* Order Metadata Header */}
                <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="flex flex-wrap items-center gap-6 tabular-nums">
                    <div>
                      <span className="text-slate-500 block">Order ID</span>
                      <span className="font-mono font-semibold text-slate-900">#{order.id}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Placed On</span>
                      <span className="font-semibold text-slate-900">{order.createdAt}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Total</span>
                      <span className="font-bold text-slate-900">{formatINR(order.total)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Payment</span>
                      <span className="font-semibold text-slate-900">
                        {order.paymentMethod === 'COD'
                          ? 'Cash on Delivery'
                          : order.paymentMethod === 'UPI'
                          ? 'UPI'
                          : 'Card'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <Truck className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {order.status === 'Delivered'
                          ? 'Delivered'
                          : `ETA ${order.estimatedDelivery}`}
                      </span>
                    </span>
                    {order.status !== 'Delivered' && (
                      <button
                        type="button"
                        onClick={() => onAdvanceStatus(order.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#C2410C] bg-white border border-slate-200 hover:border-[#C2410C] rounded-lg transition-colors"
                      >
                        Simulate Next Step
                      </button>
                    )}
                  </div>
                </div>

                {/* Shipment Stepper */}
                <div className="px-5 py-4 border-b border-slate-100">
                  <div className="grid grid-cols-4 gap-2">
                    {STEPS.map((step, idx) => {
                      const completed = idx <= currentIdx;
                      return (
                        <div key={step} className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                completed
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-200 text-slate-500'
                              }`}
                            >
                              {completed ? <Check className="w-3 h-3" /> : idx + 1}
                            </div>
                            <div
                              className={`h-0.5 flex-1 rounded ${
                                idx < currentIdx ? 'bg-emerald-600' : 'bg-slate-200'
                              }`}
                            />
                          </div>
                          <p
                            className={`text-xs font-medium ${
                              completed ? 'text-slate-900' : 'text-slate-400'
                            }`}
                          >
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items */}
                <div className="p-5 divide-y divide-slate-100">
                  {order.items.map((item) => (
                    <div
                      key={`${order.id}-${item.productId}-${item.selectedVariant}-${item.selectedColor}`}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F4F5F7] shrink-0">
                          <ProductMedia
                            image={item.image}
                            svgVariant={item.svgVariant}
                            name={item.name}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                            {item.brand}
                          </p>
                          <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {item.selectedColor} · {item.selectedVariant} · Qty {item.quantity} ·{' '}
                            {formatINR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBuyAgain(item.productId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Buy Again</span>
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
      </div>
    </section>
  );
};
