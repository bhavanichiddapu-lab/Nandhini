import React from 'react';
import { Heart, Home, LayoutGrid, Package, ShoppingBag } from 'lucide-react';
import { Category } from '../types/store';

interface MobileBottomNavProps {
  activeView: 'shop' | 'orders';
  activeCategory: Category;
  cartCount: number;
  wishlistCount: number;
  onGoHome: () => void;
  onOpenCategories: () => void;
  onOpenWishlist: () => void;
  onSelectOrders: () => void;
  onOpenCart: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  activeCategory,
  cartCount,
  wishlistCount,
  onGoHome,
  onOpenCategories,
  onOpenWishlist,
  onSelectOrders,
  onOpenCart,
}) => {
  return (
    <nav
      aria-label="Bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white border-t border-slate-200 px-2 grid grid-cols-5 items-center shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
    >
      <button
        type="button"
        onClick={onGoHome}
        className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
          activeView === 'shop' && activeCategory === 'All'
            ? 'text-[#D94E0F]'
            : 'text-slate-600'
        }`}
      >
        <Home className="w-4 h-4" aria-hidden="true" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={onOpenCategories}
        className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
          activeView === 'shop' && activeCategory !== 'All'
            ? 'text-[#D94E0F]'
            : 'text-slate-600'
        }`}
      >
        <LayoutGrid className="w-4 h-4" aria-hidden="true" />
        <span>Categories</span>
      </button>

      <button
        type="button"
        onClick={onOpenWishlist}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-slate-600 relative"
      >
        <Heart className="w-4 h-4" aria-hidden="true" />
        <span className="tabular-nums">
          Saved{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
        </span>
      </button>

      <button
        type="button"
        onClick={onSelectOrders}
        className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
          activeView === 'orders' ? 'text-[#D94E0F]' : 'text-slate-600'
        }`}
      >
        <Package className="w-4 h-4" aria-hidden="true" />
        <span>Orders</span>
      </button>

      <button
        type="button"
        onClick={onOpenCart}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-slate-600 relative"
      >
        <div className="relative">
          <ShoppingBag className="w-4 h-4 text-[#D94E0F]" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#D94E0F] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </button>
    </nav>
  );
};
