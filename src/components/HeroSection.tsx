import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { formatINR, getDiscountPercent } from '../data/products';
import { Category, Product } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface HeroSectionProps {
  products: Product[];
  onSelectCategory: (cat: Category) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const PROMO_SLIDES: {
  id: string;
  kicker: string;
  title: string;
  priceLine: string;
  category: Category;
  image: string;
}[] = [
  {
    id: 'slide-tech',
    kicker: 'Flagship Tech',
    title: '5G Smartphones & Ultrabooks',
    priceLine: 'From ₹18,999 · No-cost EMI & Exchange',
    category: 'Phones',
    image: '/src/assets/images/product_flagship_smartphone_1796896782774.jpg',
  },
  {
    id: 'slide-fashion',
    kicker: 'Seasonal Wardrobe',
    title: 'Pleated Dresses & Sneakers',
    priceLine: 'Up to 40% Off · 7-Day Easy Size Swap',
    category: 'Dresses & Clothes',
    image: '/src/assets/images/product_midi_dress_1796896781560.jpg',
  },
  {
    id: 'slide-craft',
    kicker: 'Fine Accessories',
    title: 'Watches, Jewellery & Leather Bags',
    priceLine: 'Starting ₹1,499 · Express Delivery',
    category: 'Watches',
    image: '/src/assets/images/product_analog_watch_1796896783748.jpg',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  products,
  onSelectCategory,
  onOpenProduct,
  onQuickAdd,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = PROMO_SLIDES[slideIdx];

  // Pick 6 diverse items one after another: Phone, Laptop, Dress, Jewellery, Watch, Bag
  const spotlightIds = [
    'vk-ph-01', // Phone
    'vk-lp-01', // Laptop
    'vk-cl-00', // Dress
    'vk-jw-01', // Jewellery
    'vk-wt-01', // Watch
    'vk-bg-01', // Handbag
  ];
  const spotlightProducts = spotlightIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 space-y-4">
      {/* Flipkart-style Featured Deal Banner Carousel */}
      <div className="relative bg-gradient-to-r from-[#FF7A1A] via-[#FF9436] to-[#FFB35C] rounded-2xl border border-orange-300/60 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-950/80">
              {slide.kicker}
            </span>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight text-balance">
              {slide.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base font-semibold text-slate-900/90">
              {slide.priceLine}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectCategory(slide.category)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-950 hover:bg-slate-800 rounded-xl transition-colors"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1.5 ml-2">
                {PROMO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Show slide ${idx + 1}: ${s.title}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx ? 'w-6 bg-slate-950' : 'w-2 bg-slate-950/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 relative min-h-[190px] sm:min-h-[220px] bg-white">
            <img
              src={slide.image}
              alt={slide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length)
              }
              aria-label="Previous offer"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % PROMO_SLIDES.length)}
              aria-label="Next offer"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Flipkart "Still looking for these?" Diverse Product Strip (Phone -> Laptop -> Dress -> Jewellery -> Watch -> Bag) */}
      <div className="bg-white rounded-2xl border border-orange-200/80 shadow-sm p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Still looking for these?
            </h2>
            <p className="text-xs text-slate-500">
              Phones, laptops, dresses, jewellery, watches &amp; bags picked across departments
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="text-xs font-bold text-[#C2410C] hover:underline whitespace-nowrap shrink-0"
          >
            See all shelves
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {spotlightProducts.map((item) => {
            const discount = getDiscountPercent(item.price, item.mrp);
            return (
              <div
                key={item.id}
                className="group border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col hover:border-orange-300 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(item)}
                  className="aspect-[4/3] w-full bg-[#F4F5F7] overflow-hidden block"
                >
                  <ProductMedia
                    image={item.image}
                    svgVariant={item.svgVariant}
                    name={item.name}
                  />
                </button>
                <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C2410C]">
                      {item.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item)}
                      className="text-xs font-semibold text-slate-900 truncate block w-full text-left hover:text-[#C2410C]"
                    >
                      {item.name}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1 tabular-nums">
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        {formatINR(item.price)}
                      </span>
                      {discount > 0 && (
                        <span className="text-[10px] font-semibold text-emerald-700">
                          {discount}% off
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      aria-label={`Add ${item.name} to cart`}
                      className="p-1.5 rounded-lg bg-orange-50 hover:bg-[#EA580C] text-[#C2410C] hover:text-white transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
