import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MapPin,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { formatINR, getDiscountPercent } from '../data/products';
import { Product, ProductReview } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: string, color: string) => void;
  onBuyNow: (product: Product, variant: string, color: string) => void;
  onAddReview: (productId: string, review: ProductReview) => void;
}

function getDeliveryDateText(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onAddReview,
}) => {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [pincode, setPincode] = useState('560001');
  const [pincodeStatus, setPincodeStatus] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Review composer
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variantOptions[1] || product.variantOptions[0] || 'Standard');
      setSelectedColor(product.colors[0]?.name || 'Default');
      setPincodeStatus({
        valid: true,
        message: `Delivery by ${getDeliveryDateText(product.deliveryDays)} · Cash on Delivery available`,
      });
      setAddedFeedback(false);
      setShowReviewForm(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.mrp);
  const activeColorHex =
    product.colors.find((c) => c.name === selectedColor)?.hex || product.colors[0]?.hex;

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.replace(/\D/g, '');
    if (cleaned.length !== 6) {
      setPincodeStatus({
        valid: false,
        message: 'Enter a valid 6-digit Indian PIN code (e.g. 560001).',
      });
      return;
    }
    const extraDay = cleaned.startsWith('7') || cleaned.startsWith('8') ? 1 : 0;
    setPincodeStatus({
      valid: true,
      message: `Delivery to ${cleaned} by ${getDeliveryDateText(product.deliveryDays + extraDay)} · Cash on Delivery available`,
    });
  };

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      city: reviewCity.trim() || 'India',
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      verified: true,
    });
    setReviewAuthor('');
    setReviewCity('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-0 sm:p-4 lg:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white sm:rounded-2xl shadow-2xl border border-slate-200 max-h-full sm:max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
            <span>{product.category}</span>
            <span aria-hidden="true">/</span>
            <span>{product.brand}</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium truncate">{product.name}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from saved items' : 'Save item'}
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Contiguous Purchase Module */}
        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Gallery & Highlights */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-5">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 bg-[#F4F5F7]">
              <ProductMedia
                image={product.image}
                svgVariant={product.svgVariant}
                name={product.name}
                accentHex={activeColorHex}
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Key Highlights
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 border border-slate-200 rounded-lg flex items-center gap-2.5">
                <RotateCcw className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                <span className="text-slate-700 font-medium">7-Day Replacement</span>
              </div>
              <div className="p-3 border border-slate-200 rounded-lg flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                <span className="text-slate-700 font-medium">100% Authentic</span>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module, Specs & Reviews */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
                <span>{product.brand}</span>
                {product.tag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C2410C] font-semibold">{product.tag}</span>
                  </>
                )}
              </div>

              <h2
                id="pdp-title"
                className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
              >
                {product.name}
              </h2>

              <div className="mt-2.5 flex items-center gap-3 text-sm tabular-nums">
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <span>{product.rating.toFixed(1)}</span>
                  <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" aria-hidden="true" />
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-600">
                  {product.reviewCount.toLocaleString('en-IN')} verified ratings
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-emerald-700 font-medium">In Stock</span>
              </div>

              <div className="mt-4 flex items-baseline gap-3 tabular-nums">
                <span className="font-display text-3xl font-extrabold text-slate-900">
                  {formatINR(product.price)}
                </span>
                {product.mrp > product.price && (
                  <>
                    <span className="text-base text-slate-400 line-through">
                      {formatINR(product.mrp)}
                    </span>
                    <span className="text-sm font-bold text-emerald-700">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">Inclusive of all taxes (GST invoice available)</p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

            {/* Color Selector */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-900">
                Color: <span className="font-normal text-slate-600">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        active
                          ? 'border-[#C2410C] bg-[#C2410C]/5 text-slate-900 font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Variant / Size Selector */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-900">
                {product.variantLabel}:{' '}
                <span className="font-normal text-slate-600">{selectedVariant}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {product.variantOptions.map((opt) => {
                  const active = selectedVariant === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedVariant(opt)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#C2410C] bg-[#C2410C] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Purchase Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-xl transition-colors"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onBuyNow(product, selectedVariant, selectedColor)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#FB641B] hover:bg-[#E55712] rounded-xl transition-colors"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>Buy Now</span>
              </button>
            </div>

            {/* Delivery Pincode Availability Checker */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
              <form onSubmit={handlePincodeCheck} className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mr-2">
                  <MapPin className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                  <span>Delivery Check</span>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN"
                  aria-label="Enter delivery pincode"
                  className="w-36 px-3 py-1.5 text-xs font-mono tabular-nums bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-semibold text-[#C2410C] bg-white border border-slate-200 hover:border-[#C2410C] rounded-lg transition-colors"
                >
                  Check
                </button>
              </form>

              {pincodeStatus && (
                <div className="flex items-start gap-2 text-xs">
                  <Truck
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      pincodeStatus.valid ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                    aria-hidden="true"
                  />
                  <span className={pincodeStatus.valid ? 'text-slate-700' : 'text-rose-600'}>
                    {pincodeStatus.message}
                  </span>
                </div>
              )}
            </div>

            {/* Specifications Table */}
            <div className="border-t border-slate-200 pt-6">
              <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                Specifications
              </h3>
              <dl className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-sm">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-3 px-4 py-2.5 bg-white">
                    <dt className="text-slate-500 font-medium">{key}</dt>
                    <dd className="col-span-2 text-slate-900 font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Customer Reviews */}
            <div className="border-t border-slate-200 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Customer Reviews ({product.reviews.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-[#C2410C] border border-slate-200 hover:border-[#C2410C] rounded-lg transition-colors"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="Your name"
                      className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                    />
                    <input
                      type="text"
                      value={reviewCity}
                      onChange={(e) => setReviewCity(e.target.value)}
                      placeholder="City (e.g. Mumbai)"
                      className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                    />
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                    >
                      <option value={5}>5 ★ — Excellent</option>
                      <option value={4}>4 ★ — Very Good</option>
                      <option value={3}>3 ★ — Good</option>
                      <option value={2}>2 ★ — Fair</option>
                      <option value={1}>1 ★ — Poor</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Review headline"
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                  />
                  <textarea
                    required
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share fit, build quality, or battery feedback..."
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#C2410C]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              <div className="space-y-3">
                {product.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 border border-slate-200 rounded-xl bg-white space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700 tabular-nums">
                          <span>{rev.rating}</span>
                          <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" aria-hidden="true" />
                        </span>
                        <span className="font-semibold text-slate-900">{rev.title}</span>
                      </div>
                      <span className="text-slate-400">{rev.date}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    <p className="text-[11px] text-slate-500">
                      {rev.author} · {rev.city} · Verified Purchase
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
