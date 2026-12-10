import React, { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { CatalogSection } from './components/CatalogSection';
import { calculateTotals, CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { Header, ServiceMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OrdersView } from './components/OrdersView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/products';
import {
  CartItem,
  Category,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductReview,
  ShippingAddress,
} from './types/store';

const STORAGE_KEYS = {
  cart: 'velokart_cart_v1',
  wishlist: 'velokart_wishlist_v1',
  orders: 'velokart_orders_v1',
  reviews: 'velokart_reviews_v1',
  location: 'velokart_location_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<'shop' | 'orders'>('shop');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [serviceMode, setServiceMode] = useState<ServiceMode>('marketplace');
  const [searchQuery, setSearchQuery] = useState('');

  const [location, setLocation] = useState<{ pincode: string; city: string }>(() =>
    readStorage<{ pincode: string; city: string }>(STORAGE_KEYS.location, {
      pincode: '531031',
      city: 'Visakhapatnam',
    })
  );

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(STORAGE_KEYS.orders, [])
  );
  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(() =>
    readStorage<Record<string, ProductReview[]>>(STORAGE_KEYS.reviews, {})
  );

  const [promoCode, setPromoCode] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(customReviews));
    } catch {
      // ignore
    }
  }, [customReviews]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(location));
    } catch {
      // ignore
    }
  }, [location]);

  const products = useMemo(() => {
    return PRODUCTS.map((p) => {
      const added = customReviews[p.id];
      if (!added || added.length === 0) return p;
      const mergedReviews = [...added, ...p.reviews];
      const totalRatingPoints =
        p.rating * p.reviewCount + added.reduce((acc, r) => acc + r.rating, 0);
      const totalCount = p.reviewCount + added.length;
      return {
        ...p,
        reviews: mergedReviews,
        reviewCount: totalCount,
        rating: Number((totalRatingPoints / totalCount).toFixed(1)),
      };
    });
  }, [customReviews]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.productId] = (map[item.productId] || 0) + item.quantity;
    }
    return map;
  }, [cartItems]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const addToCart = (product: Product, variant?: string, color?: string) => {
    const chosenVariant =
      variant || product.variantOptions[1] || product.variantOptions[0] || 'Standard';
    const chosenColor = color || product.colors[0]?.name || 'Default';

    setCartItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === product.id &&
          i.selectedVariant === chosenVariant &&
          i.selectedColor === chosenColor
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          quantity: 1,
          selectedVariant: chosenVariant,
          selectedColor: chosenColor,
        },
      ];
    });

    showToast(`Added "${product.name}" to your bag`);
  };

  const handleBuyNow = (product: Product, variant: string, color: string) => {
    addToCart(product, variant, color);
    setSelectedProductId(null);
    setIsCheckoutOpen(true);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from saved items');
        return prev.filter((id) => id !== productId);
      }
      showToast('Saved to wishlist');
      return [...prev, productId];
    });
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCartItems((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((_, idx) => idx !== index);
      }
      const next = [...prev];
      next[index] = { ...target, quantity: nextQty };
      return next;
    });
  };

  const removeCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const saveForLater = (index: number) => {
    const target = cartItems[index];
    if (!target) return;
    setWishlistIds((prev) =>
      prev.includes(target.productId) ? prev : [...prev, target.productId]
    );
    removeCartItem(index);
    showToast('Moved item to Saved Items');
  };

  const handleAddReview = (productId: string, review: ProductReview) => {
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] || [])],
    }));
    showToast('Thank you! Your review has been published.');
  };

  const handlePlaceOrder = (
    shipping: ShippingAddress,
    paymentMethod: PaymentMethod
  ): Order => {
    const totals = calculateTotals(cartItems, products, promoCode);
    const maxDeliveryDays = cartItems.reduce((max, item) => {
      const prod = products.find((p) => p.id === item.productId);
      return Math.max(max, prod?.deliveryDays || 2);
    }, 2);

    const etaDate = new Date();
    etaDate.setDate(etaDate.getDate() + maxDeliveryDays);
    const estimatedDelivery = etaDate.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

    const newOrder: Order = {
      id: `VK-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      items: cartItems.map((item) => {
        const prod = products.find((p) => p.id === item.productId)!;
        return {
          ...item,
          name: prod.name,
          brand: prod.brand,
          price: prod.price,
          mrp: prod.mrp,
          image: prod.image,
          svgVariant: prod.svgVariant,
        };
      }),
      subtotal: totals.subtotal,
      mrpTotal: totals.mrpTotal,
      promoCode: totals.promoDiscount > 0 ? promoCode : undefined,
      promoDiscount: totals.promoDiscount,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      paymentMethod,
      shipping,
      status: 'Confirmed',
      estimatedDelivery,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setPromoCode('');
    return newOrder;
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const flow: OrderStatus[] = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = flow.indexOf(order.status);
        const nextStatus = flow[Math.min(flow.length - 1, idx + 1)];
        return { ...order, status: nextStatus };
      })
    );
  };

  const handleSelectServiceMode = (mode: ServiceMode) => {
    setServiceMode(mode);
    setActiveView('shop');
    if (mode === 'marketplace') {
      setActiveCategory('All');
    } else if (mode === 'express') {
      setActiveCategory('All');
      showToast('Showing 1-Day Express Delivery items');
    } else if (mode === 'fashion') {
      setActiveCategory('Dresses & Clothes');
    } else if (mode === 'tech') {
      setActiveCategory('Phones');
    }
  };

  const handleSelectCategory = (cat: Category) => {
    setActiveCategory(cat);
    setActiveView('shop');
    if (cat === 'All') {
      setServiceMode('marketplace');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF2E2] text-slate-900 pb-14 md:pb-0">
      <Header
        activeView={activeView}
        activeCategory={activeCategory}
        serviceMode={serviceMode}
        searchQuery={searchQuery}
        pincode={location.pincode}
        cityLabel={location.city}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onSelectServiceMode={handleSelectServiceMode}
        onSelectCategory={handleSelectCategory}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setActiveView('shop');
        }}
        onUpdateLocation={(pin, city) => {
          setLocation({ pincode: pin, city });
          showToast(`Delivery PIN updated to ${pin} (${city})`);
        }}
        onSelectOrders={() => {
          setActiveView('orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onGoHome={() => {
          setActiveView('shop');
          setServiceMode('marketplace');
          setActiveCategory('All');
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        {activeView === 'orders' ? (
          <OrdersView
            orders={orders}
            onBackToShop={() => setActiveView('shop')}
            onAdvanceStatus={handleAdvanceOrderStatus}
            onBuyAgain={(productId) => {
              const prod = products.find((p) => p.id === productId);
              if (prod) {
                addToCart(prod);
                setIsCartOpen(true);
              }
            }}
          />
        ) : (
          <>
            {activeCategory === 'All' &&
              !searchQuery.trim() &&
              serviceMode === 'marketplace' && (
                <HeroSection
                  products={products}
                  onSelectCategory={handleSelectCategory}
                  onOpenProduct={(p) => setSelectedProductId(p.id)}
                  onQuickAdd={(p) => addToCart(p)}
                />
              )}

            <CatalogSection
              products={products}
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              expressOnly={serviceMode === 'express'}
              onClearExpress={() => setServiceMode('marketplace')}
              wishlistIds={wishlistIds}
              onToggleWishlist={toggleWishlist}
              onQuickAdd={(p) => addToCart(p)}
              onOpenProduct={(p) => setSelectedProductId(p.id)}
              cartQuantities={cartQuantities}
            />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onSelectOrders={() => {
          setActiveView('orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <MobileBottomNav
        activeView={activeView}
        activeCategory={activeCategory}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onGoHome={() => {
          setActiveView('shop');
          setServiceMode('marketplace');
          setActiveCategory('All');
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCategories={() => {
          setActiveView('shop');
          setActiveCategory('Phones');
          setTimeout(() => {
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 40);
        }}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSelectOrders={() => {
          setActiveView('orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProductId(null)}
        onToggleWishlist={toggleWishlist}
        onAddToCart={addToCart}
        onBuyNow={handleBuyNow}
        onAddReview={handleAddReview}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        products={products}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onSaveForLater={saveForLater}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlistIds}
        products={products}
        onRemove={(id) => toggleWishlist(id)}
        onMoveToCart={(product) => {
          addToCart(product);
          setWishlistIds((prev) => prev.filter((id) => id !== product.id));
        }}
        onOpenProduct={(p) => setSelectedProductId(p.id)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        products={products}
        promoCode={promoCode}
        onPlaceOrder={handlePlaceOrder}
        onViewOrders={() => {
          setActiveView('orders');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-5 right-4 sm:right-5 z-50 flex items-center gap-2.5 px-4 py-3 bg-slate-900 text-white text-xs font-medium rounded-xl shadow-lg border border-slate-700"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
