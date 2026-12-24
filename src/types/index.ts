export type CollectionSlug =
  | 'smartphones'
  | 'laptops'
  | 'tablets'
  | 'headphones-earbuds'
  | 'smartwatches'
  | 'cameras'
  | 'gaming-accessories'
  | 'computer-accessories'
  | 'speakers'
  | 'smart-home'
  | 'monitors'
  | 'keyboards-mice';

export type AvailabilityStatus = 'in_stock' | 'low_stock' | 'made_to_order' | 'out_of_stock';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  brand: string;
  model: string;
  name: string;
  subtitle: string;
  collection: CollectionSlug;
  collectionLabel: string;
  price: number; // INR
  compareAtPrice?: number; // MRP in INR
  rating: number;
  reviewCount: number;
  description: string;
  editorialNote: string;
  highlights: string[];
  warranty: string;
  images: string[];
  badge?: 'Best Seller' | 'New Launch' | 'Top Deal' | 'Trending' | 'Pro Pick';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isTopDeal?: boolean;
  stock: number;
  availability: AvailabilityStatus;
  finishes: string[]; // Colors / variants
  selectedDefaultFinish: string;
  origin: string;
  care: string;
  specs: ProductSpec[];
  reviews: ProductReview[];
  createdAt: string;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  curatorialNote: string;
  image: string;
  itemCountLabel: string;
  layoutHint: 'tall' | 'wide' | 'standard';
  accent: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  finish: string;
}

export interface DeliveryAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryNotes?: string;
  giftMessage?: string;
}

export interface OrderItemSnapshot {
  productId: string;
  sku: string;
  brand?: string;
  name: string;
  collectionLabel: string;
  image: string;
  finish: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  address: DeliveryAddress;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;
  courtesyDiscount: number;
  courtesyCode?: string;
  total: number;
  trackingNote?: string;
}

export interface StoreSettings {
  brandName: string;
  complimentaryShippingThreshold: number;
  standardShippingFee: number;
  announcementMessages: string[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'warning';
}
