import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Heart, ShoppingBag, SlidersHorizontal, Star, X } from 'lucide-react';
import { ALL_BRANDS, formatINR, getDiscountPercent } from '../data/products';
import { Category, Product, SortOption } from '../types/store';
import { ProductMedia } from './ProductMedia';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  onClearSearch: () => void;
  expressOnly?: boolean;
  onClearExpress?: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  cartQuantities: Record<string, number>;
}

const CATEGORIES: Category[] = [
  'All',
  'Phones',
  'Laptops',
  'Dresses & Clothes',
  'Shoes',
  'Watches',
  'Jewellery',
  'Bags',
  'Audio & Tech',
];

type PriceBand = 'all' | 'under_2500' | '2500_10000' | 'above_10000';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  qtyInCart: number;
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (p: Product) => void;
  onOpenProduct: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  qtyInCart,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
}) => {
  const discount = getDiscountPercent(product.price, product.mrp);

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Uniform 4:3 Media Zone */}
      <div className="relative aspect-[4/3] w-full bg-[#F4F5F7] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#EA580C]"
          aria-label={`View details for ${product.name}`}
        >
          <ProductMedia
            image={product.image}
            svgVariant={product.svgVariant}
            name={product.name}
            accentHex={product.colors[0]?.hex}
          />
        </button>

        {product.tag && (
          <span className="absolute top-3 left-3 text-[11px] font-semibold tracking-wide text-slate-800 bg-white/95 px-2 py-0.5 rounded border border-slate-200/80 pointer-events-none">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from saved items`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white border border-slate-200 flex items-center justify-center transition-colors duration-150"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-500'
            }`}
          />
        </button>
      </div>

      {/* Identical Field Order Metadata & Actions */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
            <span className="truncate">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.category}</span>
          </div>

          <h3 className="mt-1 font-display text-sm sm:text-base font-semibold text-slate-900 leading-snug truncate">
            <button
              type="button"
              onClick={() => onOpenProduct(product)}
              className="hover:text-[#C2410C] transition-colors text-left w-full truncate"
            >
              {product.name}
            </button>
          </h3>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-600 tabular-nums">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <span>{product.rating.toFixed(1)}</span>
              <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" aria-hidden="true" />
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>{product.reviewCount.toLocaleString('en-IN')} reviews</span>
          </div>

          <div className="mt-2 flex items-baseline gap-2 tabular-nums">
            <span className="text-base sm:text-lg font-bold text-slate-900">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <>
                <span className="text-xs text-slate-400 line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="text-xs font-semibold text-emerald-700">
                  {discount}% off
                </span>
              </>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap ${
              qtyInCart > 0
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-[#C2410C] text-white hover:bg-[#9A3412]'
            }`}
          >
            {qtyInCart > 0 ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">In Bag ({qtyInCart})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            className="px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  expressOnly = false,
  onClearExpress,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
  cartQuantities,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceBand, setPriceBand] = useState<PriceBand>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetAllFilters = () => {
    onSelectCategory('All');
    onClearSearch();
    onClearExpress?.();
    setPriceBand('all');
    setMinRating(0);
    setSelectedBrands([]);
    setSortBy('featured');
  };

  const hasDeepFilter =
    activeCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    expressOnly ||
    priceBand !== 'all' ||
    minRating > 0 ||
    selectedBrands.length > 0 ||
    sortBy !== 'featured';

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (expressOnly && p.deliveryDays > 1) return false;
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;

      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (priceBand === 'under_2500' && p.price >= 2500) return false;
      if (priceBand === '2500_10000' && (p.price < 2500 || p.price > 10000)) return false;
      if (priceBand === 'above_10000' && p.price <= 10000) return false;

      if (minRating > 0 && p.rating < minRating) return false;

      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating_desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'discount_desc':
        sorted.sort(
          (a, b) => getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp)
        );
        break;
      default:
        break;
    }

    return sorted;
  }, [products, activeCategory, searchQuery, expressOnly, priceBand, minRating, selectedBrands, sortBy]);

  // Flipkart-style sequential shelves when browsing "All" with no active filter narrowing
  const departmentShelves = useMemo(() => {
    return [
      {
        id: 'tech',
        title: 'Smartphones, Laptops & Personal Tech',
        subtitle: '5G phones, aluminum ultrabooks, ANC audio & desk gear',
        viewAllCategory: 'Phones' as Category,
        items: products.filter((p) =>
          ['Phones', 'Laptops', 'Audio & Tech'].includes(p.category)
        ),
      },
      {
        id: 'fashion',
        title: 'Dresses, Apparel & Footwear',
        subtitle: 'Pleated midi dresses, tailored overshirts, sneakers & leather boots',
        viewAllCategory: 'Dresses & Clothes' as Category,
        items: products.filter((p) =>
          ['Dresses & Clothes', 'Shoes'].includes(p.category)
        ),
      },
      {
        id: 'lifestyle',
        title: 'Watches, Jewellery & Handbags',
        subtitle: 'Chronograph watches, 22K gold-plated sets, leather totes & backpacks',
        viewAllCategory: 'Watches' as Category,
        items: products.filter((p) =>
          ['Watches', 'Jewellery', 'Bags'].includes(p.category)
        ),
      },
    ];
  }, [products]);

  return (
    <section
      id="catalog-section"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-6"
    >
      {!hasDeepFilter ? (
        /* Sequential Flipkart-style Department Shelves one after another on Orange Canvas */
        departmentShelves.map((shelf) => (
          <div
            key={shelf.id}
            className="bg-white rounded-xl border border-orange-200/80 shadow-sm p-5 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {shelf.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{shelf.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory(shelf.viewAllCategory)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {shelf.items.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  qtyInCart={cartQuantities[product.id] || 0}
                  onToggleWishlist={onToggleWishlist}
                  onQuickAdd={onQuickAdd}
                  onOpenProduct={onOpenProduct}
                />
              ))}
            </div>
          </div>
        ))
      ) : (
        /* Deep Faceted Catalog & Filter View when Category, Search, or Filter is Active */
        <div className="bg-white rounded-xl border border-orange-200/80 shadow-sm p-5 sm:p-6">
          {/* Top Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter by department"
                className="inline-flex items-center gap-1 p-1 bg-orange-50 rounded-lg overflow-x-auto max-w-full"
              >
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#C2410C] shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
                Showing {filteredProducts.length} of {products.length} items
              </span>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Filters</span>
              </button>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#EA580C]"
                >
                  <option value="featured">Featured Relevance</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating_desc">Customer Rating</option>
                  <option value="discount_desc">Highest Savings</option>
                </select>
              </div>
            </div>
          </div>

          {/* Search Query Notice */}
          {searchQuery.trim() && (
            <div className="mt-4 flex items-center justify-between px-4 py-2.5 bg-orange-50/70 border border-orange-200 rounded-lg text-sm">
              <span className="text-slate-700">
                Search results for <strong className="text-slate-900">&ldquo;{searchQuery}&rdquo;</strong>
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2410C] hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          )}

          {/* Sidebar + Grid */}
          <div className="mt-6 flex flex-col lg:flex-row gap-7 items-start">
            <aside
              aria-label="Product filters"
              className={`w-full lg:w-60 shrink-0 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-6 ${
                mobileFiltersOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h2 className="font-display text-sm font-bold text-slate-900">Filters</h2>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-semibold text-[#C2410C] hover:underline"
                >
                  Reset All
                </button>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
                  Price Range
                </h3>
                <div className="space-y-2">
                  {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under_2500', label: 'Under ₹2,500' },
                    { id: '2500_10000', label: '₹2,500 – ₹10,000' },
                    { id: 'above_10000', label: 'Above ₹10,000' },
                  ].map((band) => (
                    <label
                      key={band.id}
                      className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer hover:text-slate-900"
                    >
                      <input
                        type="radio"
                        name="priceBand"
                        checked={priceBand === band.id}
                        onChange={() => setPriceBand(band.id as PriceBand)}
                        className="accent-[#EA580C] w-4 h-4"
                      />
                      <span>{band.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
                  Customer Rating
                </h3>
                <div className="space-y-2">
                  {[
                    { val: 0, label: 'All Ratings' },
                    { val: 4.5, label: '4.5 ★ & above' },
                    { val: 4.7, label: '4.7 ★ & above' },
                  ].map((r) => (
                    <label
                      key={r.val}
                      className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer hover:text-slate-900"
                    >
                      <input
                        type="radio"
                        name="minRating"
                        checked={minRating === r.val}
                        onChange={() => setMinRating(r.val)}
                        className="accent-[#EA580C] w-4 h-4"
                      />
                      <span>{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <h3 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
                  Brands
                </h3>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {ALL_BRANDS.map((brand) => {
                    const checked = selectedBrands.includes(brand);
                    return (
                      <label
                        key={brand}
                        className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer hover:text-slate-900"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBrand(brand)}
                          className="accent-[#EA580C] w-4 h-4 rounded"
                        />
                        <span className="truncate">{brand}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </aside>

            <div className="flex-1 w-full">
              {filteredProducts.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-12 text-center">
                  <p className="font-display text-lg font-bold text-slate-900">
                    No matching products found
                  </p>
                  <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                    Try adjusting your price range, clearing selected brands, or viewing all departments.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-lg transition-colors"
                  >
                    View All Departments
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      qtyInCart={cartQuantities[product.id] || 0}
                      onToggleWishlist={onToggleWishlist}
                      onQuickAdd={onQuickAdd}
                      onOpenProduct={onOpenProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
