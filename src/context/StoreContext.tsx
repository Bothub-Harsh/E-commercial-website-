import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import type {
  CartItem,
  DeliveryAddress,
  Order,
  OrderStatus,
  Product,
  ProductReview,
  StoreSettings,
  ToastMessage,
} from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { INITIAL_ORDERS } from '../data/orders';
import { deriveAvailability, generateOrderNumber } from '../utils/format';

const STORAGE_KEY = 'volt_core_electronics_v1';

interface PersistedState {
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  wishlist: string[];
  newsletterSubscribers: string[];
  settings: StoreSettings;
}

const DEFAULT_SETTINGS: StoreSettings = {
  brandName: 'VOLT & CORE',
  complimentaryShippingThreshold: 999,
  standardShippingFee: 149,
  announcementMessages: [
    'Free Insured Express Shipping on orders above ₹999 across India',
    'New Drop: iPhone 16 Pro Max, Galaxy S25 Ultra & MacBook Air M4 now live',
    'No payment gateway required — reserve online and confirm directly with our desk',
  ],
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : INITIAL_PRODUCTS,
        orders: Array.isArray(parsed.orders) ? parsed.orders : INITIAL_ORDERS,
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
        newsletterSubscribers: Array.isArray(parsed.newsletterSubscribers) ? parsed.newsletterSubscribers : [],
        settings: parsed.settings ? { ...DEFAULT_SETTINGS, ...parsed.settings } : DEFAULT_SETTINGS,
      };
    }
  } catch {
    // Fallback cleanly to seed data
  }
  return {
    products: INITIAL_PRODUCTS,
    orders: INITIAL_ORDERS,
    cart: [],
    wishlist: ['e-iphone-16-pro', 'e-sony-xm5'],
    newsletterSubscribers: [],
    settings: DEFAULT_SETTINGS,
  };
}

interface StoreContextValue {
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  wishlist: string[];
  settings: StoreSettings;
  newsletterSubscribers: string[];
  toasts: ToastMessage[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProductId: string | null;
  cartCount: number;
  cartSubtotal: number;
  courtesyCode: string;
  courtesyDiscount: number;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProductId: (id: string | null) => void;
  addToCart: (productId: string, quantity?: number, finish?: string, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, finish: string) => void;
  updateCartQuantity: (productId: string, finish: string, quantity: number) => void;
  clearCart: () => void;
  applyCourtesyCode: (code: string) => boolean;
  clearCourtesyCode: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (address: DeliveryAddress) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (product: Omit<Product, 'id' | 'reviews' | 'createdAt' | 'availability'>) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addProductReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; alreadySubscribed: boolean };
  updateSettings: (patch: Partial<StoreSettings>) => void;
  resetDemoData: () => void;
  showToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  getProductById: (id: string) => Product | undefined;
  getProductBySlug: (slug: string) => Product | undefined;
  getOrderById: (id: string) => Order | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [courtesyCode, setCourtesyCode] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, tone: ToastMessage['tone'] = 'default') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast],
  );

  const getProductById = useCallback(
    (id: string) => state.products.find((p) => p.id === id),
    [state.products],
  );

  const getProductBySlug = useCallback(
    (slug: string) => state.products.find((p) => p.slug === slug),
    [state.products],
  );

  const getOrderById = useCallback(
    (id: string) => state.orders.find((o) => o.id === id || o.orderNumber === id),
    [state.orders],
  );

  const addToCart = useCallback(
    (productId: string, quantity = 1, finish?: string, openDrawer = true) => {
      const product = state.products.find((p) => p.id === productId);
      if (!product) return;
      if (product.availability === 'out_of_stock' || (product.stock <= 0 && product.availability !== 'made_to_order')) {
        showToast('Currently on waitlist', `${product.name} is temporarily out of stock.`, 'warning');
        return;
      }
      const chosenFinish = finish || product.selectedDefaultFinish || product.finishes[0];
      setState((prev) => {
        const existingIdx = prev.cart.findIndex(
          (i) => i.productId === productId && i.finish === chosenFinish,
        );
        const nextCart = [...prev.cart];
        if (existingIdx >= 0) {
          const nextQty = Math.min(
            product.availability === 'made_to_order' ? 10 : Math.max(1, product.stock),
            nextCart[existingIdx].quantity + quantity,
          );
          nextCart[existingIdx] = { ...nextCart[existingIdx], quantity: nextQty };
        } else {
          nextCart.push({
            productId,
            quantity: Math.max(1, quantity),
            finish: chosenFinish,
          });
        }
        return { ...prev, cart: nextCart };
      });
      showToast('Added to Bag', `${product.name} — ${chosenFinish}`, 'success');
      if (openDrawer) setCartOpen(true);
    },
    [state.products, showToast],
  );

  const removeFromCart = useCallback(
    (productId: string, finish: string) => {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter((i) => !(i.productId === productId && i.finish === finish)),
      }));
    },
    [],
  );

  const updateCartQuantity = useCallback(
    (productId: string, finish: string, quantity: number) => {
      const product = state.products.find((p) => p.id === productId);
      if (quantity <= 0) {
        removeFromCart(productId, finish);
        return;
      }
      const maxAllowed =
        product && product.availability !== 'made_to_order'
          ? Math.max(1, product.stock)
          : 12;
      setState((prev) => ({
        ...prev,
        cart: prev.cart.map((item) =>
          item.productId === productId && item.finish === finish
            ? { ...item, quantity: Math.min(maxAllowed, quantity) }
            : item,
        ),
      }));
    },
    [state.products, removeFromCart],
  );

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [] }));
    setCourtesyCode('');
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = state.products.find((p) => p.id === productId);
      setState((prev) => {
        const exists = prev.wishlist.includes(productId);
        const nextWishlist = exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId];
        if (product) {
          showToast(
            exists ? 'Removed from Wishlist' : 'Saved to Wishlist',
            product.name,
            exists ? 'default' : 'success',
          );
        }
        return { ...prev, wishlist: nextWishlist };
      });
    },
    [state.products, showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => state.wishlist.includes(productId),
    [state.wishlist],
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart],
  );

  const cartSubtotal = useMemo(
    () =>
      state.cart.reduce((sum, item) => {
        const p = state.products.find((prod) => prod.id === item.productId);
        return sum + (p ? p.price * item.quantity : 0);
      }, 0),
    [state.cart, state.products],
  );

  const courtesyDiscount = useMemo(() => {
    if (courtesyCode.toUpperCase() === 'WELCOME10') {
      return Math.round(cartSubtotal * 0.1);
    }
    return 0;
  }, [courtesyCode, cartSubtotal]);

  const applyCourtesyCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      if (normalized === 'WELCOME10') {
        setCourtesyCode('WELCOME10');
        showToast('Courtesy Code Applied', '10% welcome allowance reflected in summary.', 'success');
        return true;
      }
      showToast('Code not recognised', 'Try courtesy code WELCOME10.', 'warning');
      return false;
    },
    [showToast],
  );

  const clearCourtesyCode = useCallback(() => {
    setCourtesyCode('');
  }, []);

  const placeOrder = useCallback(
    (address: DeliveryAddress): Order => {
      const snapshots = state.cart
        .map((item) => {
          const p = state.products.find((prod) => prod.id === item.productId);
          if (!p) return null;
          return {
            productId: p.id,
            sku: p.sku,
            brand: p.brand,
            name: p.name,
            collectionLabel: p.collectionLabel,
            image: p.images[0],
            finish: item.finish,
            unitPrice: p.price,
            quantity: item.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const subtotal = snapshots.reduce((sum, s) => sum + s.unitPrice * s.quantity, 0);
      const shippingFee =
        subtotal >= state.settings.complimentaryShippingThreshold || subtotal === 0
          ? 0
          : state.settings.standardShippingFee;
      const discount = courtesyCode === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
      const total = Math.max(0, subtotal - discount + shippingFee);

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber: generateOrderNumber(),
        createdAt: new Date().toISOString(),
        status: 'Pending',
        address,
        items: snapshots,
        subtotal,
        shippingFee,
        courtesyDiscount: discount,
        courtesyCode: discount > 0 ? courtesyCode : undefined,
        total,
        trackingNote: 'Awaiting studio confirmation & dispatch scheduling.',
      };

      setState((prev) => {
        const updatedProducts = prev.products.map((product) => {
          const orderedQty = snapshots
            .filter((s) => s.productId === product.id)
            .reduce((acc, s) => acc + s.quantity, 0);
          if (orderedQty === 0) return product;
          const nextStock = Math.max(0, product.stock - orderedQty);
          return {
            ...product,
            stock: nextStock,
            availability: deriveAvailability(nextStock, product.availability),
          };
        });
        return {
          ...prev,
          products: updatedProducts,
          orders: [newOrder, ...prev.orders],
          cart: [],
        };
      });
      setCourtesyCode('');
      showToast('Order Confirmed', `Reference ${newOrder.orderNumber} received by our studio.`, 'success');
      return newOrder;
    },
    [state.cart, state.products, state.settings, courtesyCode, showToast],
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      }));
      showToast('Order Updated', `Fulfillment status changed to ${status}.`, 'success');
    },
    [showToast],
  );

  const addProduct = useCallback(
    (input: Omit<Product, 'id' | 'reviews' | 'createdAt' | 'availability'>): Product => {
      const created: Product = {
        ...input,
        id: `p-${Date.now()}`,
        availability: deriveAvailability(input.stock),
        reviews: [],
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({ ...prev, products: [created, ...prev.products] }));
      showToast('Product Added', `${created.name} is now live in the catalog.`, 'success');
      return created;
    },
    [showToast],
  );

  const updateProduct = useCallback(
    (id: string, patch: Partial<Product>) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.map((p) => {
          if (p.id !== id) return p;
          const nextStock = patch.stock !== undefined ? patch.stock : p.stock;
          const nextAvailability =
            patch.availability ?? deriveAvailability(nextStock, p.availability);
          return { ...p, ...patch, stock: nextStock, availability: nextAvailability };
        }),
      }));
      showToast('Catalog Updated', 'Product details saved successfully.', 'success');
    },
    [showToast],
  );

  const deleteProduct = useCallback(
    (id: string) => {
      const existing = state.products.find((p) => p.id === id);
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
        cart: prev.cart.filter((i) => i.productId !== id),
        wishlist: prev.wishlist.filter((w) => w !== id),
      }));
      if (existing) {
        showToast('Product Removed', `${existing.name} removed from catalog.`);
      }
    },
    [state.products, showToast],
  );

  const addProductReview = useCallback(
    (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => {
      const newReview: ProductReview = {
        ...review,
        id: `r-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        verified: true,
      };
      setState((prev) => ({
        ...prev,
        products: prev.products.map((p) => {
          if (p.id !== productId) return p;
          const nextReviews = [newReview, ...p.reviews];
          const avg =
            nextReviews.reduce((acc, r) => acc + r.rating, 0) / nextReviews.length;
          return {
            ...p,
            reviews: nextReviews,
            rating: Math.round(avg * 10) / 10,
            reviewCount: p.reviewCount + 1,
          };
        }),
      }));
      showToast('Review Published', 'Thank you for sharing your impression.', 'success');
    },
    [showToast],
  );

  const subscribeNewsletter = useCallback(
    (email: string) => {
      const clean = email.trim().toLowerCase();
      if (state.newsletterSubscribers.includes(clean)) {
        return { ok: true, alreadySubscribed: true };
      }
      setState((prev) => ({
        ...prev,
        newsletterSubscribers: [...prev.newsletterSubscribers, clean],
      }));
      showToast('Welcome to the Journal', 'You are now subscribed to seasonal notes.', 'success');
      return { ok: true, alreadySubscribed: false };
    },
    [state.newsletterSubscribers, showToast],
  );

  const updateSettings = useCallback(
    (patch: Partial<StoreSettings>) => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
      showToast('Settings Saved', 'Storefront preferences updated.', 'success');
    },
    [showToast],
  );

  const resetDemoData = useCallback(() => {
    setState({
      products: INITIAL_PRODUCTS,
      orders: INITIAL_ORDERS,
      cart: [],
      wishlist: ['e-iphone-16-pro', 'e-sony-xm5'],
      newsletterSubscribers: [],
      settings: DEFAULT_SETTINGS,
    });
    setCourtesyCode('');
    showToast('Archive Restored', 'Demo catalog and sample orders have been reset.');
  }, [showToast]);

  const value: StoreContextValue = {
    products: state.products,
    orders: state.orders,
    cart: state.cart,
    wishlist: state.wishlist,
    settings: state.settings,
    newsletterSubscribers: state.newsletterSubscribers,
    toasts,
    isCartOpen,
    isSearchOpen,
    quickViewProductId,
    cartCount,
    cartSubtotal,
    courtesyCode,
    courtesyDiscount,
    setCartOpen,
    setSearchOpen,
    setQuickViewProductId,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    applyCourtesyCode,
    clearCourtesyCode,
    toggleWishlist,
    isWishlisted,
    placeOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addProductReview,
    subscribeNewsletter,
    updateSettings,
    resetDemoData,
    showToast,
    dismissToast,
    getProductById,
    getProductBySlug,
    getOrderById,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
