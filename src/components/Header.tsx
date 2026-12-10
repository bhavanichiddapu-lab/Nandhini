import React, { useState } from 'react';
import {
  Briefcase,
  Check,
  Footprints,
  Gem,
  Headphones,
  Heart,
  Laptop,
  LayoutGrid,
  MapPin,
  Package,
  Search,
  Shirt,
  ShoppingBag,
  Smartphone,
  Watch,
  X,
  Zap,
} from 'lucide-react';
import { Category } from '../types/store';

export type ServiceMode = 'marketplace' | 'express' | 'fashion' | 'tech';

interface HeaderProps {
  activeView: 'shop' | 'orders';
  activeCategory: Category;
  serviceMode: ServiceMode;
  searchQuery: string;
  pincode: string;
  cityLabel: string;
  cartCount: number;
  wishlistCount: number;
  onSelectServiceMode: (mode: ServiceMode) => void;
  onSelectCategory: (category: Category) => void;
  onSearchChange: (q: string) => void;
  onUpdateLocation: (pincode: string, city: string) => void;
  onSelectOrders: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onGoHome: () => void;
}

const CATEGORY_STRIP: {
  label: string;
  category: Category;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { label: 'For You', category: 'All', icon: LayoutGrid },
  { label: 'Mobiles', category: 'Phones', icon: Smartphone },
  { label: 'Laptops', category: 'Laptops', icon: Laptop },
  { label: 'Fashion', category: 'Dresses & Clothes', icon: Shirt },
  { label: 'Shoes', category: 'Shoes', icon: Footprints },
  { label: 'Watches', category: 'Watches', icon: Watch },
  { label: 'Jewellery', category: 'Jewellery', icon: Gem },
  { label: 'Bags', category: 'Bags', icon: Briefcase },
  { label: 'Electronics', category: 'Audio & Tech', icon: Headphones },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  activeCategory,
  serviceMode,
  searchQuery,
  pincode,
  cityLabel,
  cartCount,
  wishlistCount,
  onSelectServiceMode,
  onSelectCategory,
  onSearchChange,
  onUpdateLocation,
  onSelectOrders,
  onOpenCart,
  onOpenWishlist,
  onGoHome,
}) => {
  const [editingLocation, setEditingLocation] = useState(false);
  const [pinDraft, setPinDraft] = useState(pincode);
  const [cityDraft, setCityDraft] = useState(cityLabel);

  const handleSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinDraft.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length === 6) {
      onUpdateLocation(cleaned, cityDraft.trim() || 'India');
      setEditingLocation(false);
    }
  };

  return (
    <header className="bg-gradient-to-b from-[#E63E00] via-[#FF6200] to-[#FF851B] text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-3 space-y-3">
        {/* Row 1: Flipkart-style 4 Service Switcher Tiles + Desktop Bag/Orders */}
        <div className="flex items-center justify-between gap-3">
          <div className="grid grid-cols-4 gap-2 sm:gap-2.5 flex-1 max-w-xl">
            <button
              type="button"
              onClick={() => {
                onSelectServiceMode('marketplace');
                onGoHome();
              }}
              className={`px-2.5 py-2 rounded-xl flex items-center justify-center gap-1.5 text-xs font-extrabold transition-transform active:scale-[0.98] whitespace-nowrap ${
                serviceMode === 'marketplace' && activeView === 'shop'
                  ? 'bg-[#FFE500] text-slate-950 shadow-sm'
                  : 'bg-white/95 text-slate-800 hover:bg-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#D94E0F] shrink-0" aria-hidden="true" />
              <span className="truncate">VeloKart</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectServiceMode('express')}
              className={`px-2.5 py-2 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-transform active:scale-[0.98] whitespace-nowrap ${
                serviceMode === 'express'
                  ? 'bg-[#FFE500] text-slate-950 shadow-sm'
                  : 'bg-white/95 text-slate-800 hover:bg-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-[#EA580C] shrink-0" aria-hidden="true" />
              <span className="truncate">Express</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectServiceMode('fashion')}
              className={`px-2.5 py-2 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-transform active:scale-[0.98] whitespace-nowrap ${
                serviceMode === 'fashion'
                  ? 'bg-[#FFE500] text-slate-950 shadow-sm'
                  : 'bg-white/95 text-slate-800 hover:bg-white'
              }`}
            >
              <Shirt className="w-3.5 h-3.5 text-[#C2410C] shrink-0" aria-hidden="true" />
              <span className="truncate">Fashion</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectServiceMode('tech')}
              className={`px-2.5 py-2 rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-transform active:scale-[0.98] whitespace-nowrap ${
                serviceMode === 'tech'
                  ? 'bg-[#FFE500] text-slate-950 shadow-sm'
                  : 'bg-white/95 text-slate-800 hover:bg-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 text-[#C2410C] shrink-0" aria-hidden="true" />
              <span className="truncate">Mobiles</span>
            </button>
          </div>

          {/* Desktop Quick Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenWishlist}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-black/15 hover:bg-black/25 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Heart className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Saved ({wishlistCount})</span>
            </button>

            <button
              type="button"
              onClick={onSelectOrders}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'orders'
                  ? 'bg-white text-[#C2410C]'
                  : 'text-white bg-black/15 hover:bg-black/25'
              }`}
            >
              <Package className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Orders</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold text-slate-950 bg-[#FFE500] hover:bg-[#FACC15] rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Cart ({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Row 2: Location / PIN Address Bar (matching Flipkart screenshot) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {!editingLocation ? (
            <button
              type="button"
              onClick={() => {
                setPinDraft(pincode);
                setCityDraft(cityLabel);
                setEditingLocation(true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/20 hover:bg-black/30 text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#FFE500] shrink-0" aria-hidden="true" />
              <span className="font-mono font-semibold tabular-nums">{pincode}</span>
              <span className="text-orange-100">· {cityLabel} · Change address</span>
            </button>
          ) : (
            <form onSubmit={handleSaveLocation} className="flex flex-wrap items-center gap-1.5">
              <input
                type="text"
                maxLength={6}
                value={pinDraft}
                onChange={(e) => setPinDraft(e.target.value)}
                placeholder="6-digit PIN"
                aria-label="Enter 6-digit PIN code"
                className="w-24 px-2.5 py-1 text-xs font-mono tabular-nums text-slate-900 bg-white rounded-md focus:outline-none"
              />
              <input
                type="text"
                value={cityDraft}
                onChange={(e) => setCityDraft(e.target.value)}
                placeholder="City"
                aria-label="Enter city name"
                className="w-28 px-2.5 py-1 text-xs text-slate-900 bg-white rounded-md focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-slate-950 bg-[#FFE500] rounded-md"
              >
                <Check className="w-3 h-3" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={() => setEditingLocation(false)}
                className="px-2 py-1 text-xs text-white/90 hover:text-white"
              >
                Cancel
              </button>
            </form>
          )}

          <span className="hidden sm:inline text-[11px] font-medium text-orange-100">
            Free Express Delivery on ₹999+ · Cash on Delivery Available
          </span>
        </div>

        {/* Row 3: Full-Width Crisp White Search Bar */}
        <div className="relative flex items-center">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search for phones, laptops, dresses, watches, jewellery, bags..."
            aria-label="Search for products, brands and more"
            className="w-full pl-10 pr-10 py-2.5 sm:py-3 text-sm bg-white text-slate-900 placeholder:text-slate-400 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FFE500]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Row 4: White-Icon Horizontal Category Strip directly on Orange */}
        <nav
          aria-label="Shopping departments"
          className="flex items-center justify-between gap-2 overflow-x-auto pt-1 pb-0.5"
        >
          {CATEGORY_STRIP.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === 'shop' && activeCategory === item.category;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectCategory(item.category)}
                className="flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-lg shrink-0 min-w-[68px] transition-colors group"
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isActive
                      ? 'bg-white text-[#D94E0F] shadow-sm'
                      : 'bg-white/15 text-white group-hover:bg-white/25'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <span
                  className={`text-[11px] whitespace-nowrap ${
                    isActive ? 'font-bold text-white' : 'font-medium text-orange-50'
                  }`}
                >
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-0.5 w-6 rounded-full transition-opacity ${
                    isActive ? 'bg-white opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
