export type Category =
  | 'All'
  | 'Phones'
  | 'Laptops'
  | 'Dresses & Clothes'
  | 'Shoes'
  | 'Watches'
  | 'Jewellery'
  | 'Bags'
  | 'Audio & Tech';

export type SortOption =
  | 'featured'
  | 'price_asc'
  | 'price_desc'
  | 'rating_desc'
  | 'discount_desc';

export type SvgProductVariant =
  | 'smartphone'
  | 'laptop'
  | 'dress'
  | 'jewellery'
  | 'earrings'
  | 'handbag'
  | 'backpack'
  | 'analog_watch'
  | 'overshirt'
  | 'sneakers'
  | 'headphones'
  | 'smartwatch'
  | 'boots'
  | 'tshirt'
  | 'denim'
  | 'canvas_shoe'
  | 'keyboard'
  | 'charger'
  | 'wallet'
  | 'sunglasses';

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<Category, 'All'>;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  tag?: string;
  image?: string;
  svgVariant: SvgProductVariant;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  variantLabel: string;
  variantOptions: string[];
  colors: ProductColor[];
  inStock: boolean;
  deliveryDays: number;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedVariant: string;
  selectedColor: string;
}

export type PaymentMethod = 'COD' | 'UPI' | 'CARD';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  quantity: number;
  selectedVariant: string;
  selectedColor: string;
  image?: string;
  svgVariant: SvgProductVariant;
}

export type OrderStatus = 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered';

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  mrpTotal: number;
  promoCode?: string;
  promoDiscount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  shipping: ShippingAddress;
  status: OrderStatus;
  estimatedDelivery: string;
}
