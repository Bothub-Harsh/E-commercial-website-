import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  ArrowUpRight,
  Search,
  Plus,
  Edit3,
  Trash2,
  X,
  Menu,
  Download,
  RotateCcw,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { REVENUE_HISTORY } from '../data/orders';
import { ToastContainer } from '../components/ToastContainer';
import type { CollectionSlug, Order, OrderStatus, Product } from '../types';
import {
  exportToCsv,
  formatCurrency,
  formatDate,
  getAvailabilityDotColor,
  getAvailabilityLabel,
  getOrderStatusBadgeClasses,
  slugify,
} from '../utils/format';

type AdminTab = 'overview' | 'products' | 'orders' | 'clients' | 'settings';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const STUDIO_IMAGES = [
  { label: 'Smartphone', path: '/images/electronics/smartphone.jpg' },
  { label: 'Smartphone 2', path: '/images/electronics/smartphone-2.jpg' },
  { label: 'Laptop', path: '/images/electronics/laptop.jpg' },
  { label: 'Desk Setup', path: '/images/electronics/laptop-desk.jpg' },
  { label: 'Tablet', path: '/images/electronics/tablet.jpg' },
  { label: 'Headphones', path: '/images/electronics/headphones.jpg' },
  { label: 'Earbuds', path: '/images/electronics/earbuds.jpg' },
  { label: 'Smartwatch', path: '/images/electronics/smartwatch-2.jpg' },
  { label: 'Camera', path: '/images/electronics/camera.jpg' },
  { label: 'Gaming', path: '/images/electronics/gaming.jpg' },
  { label: 'Speaker', path: '/images/electronics/speaker.jpg' },
  { label: 'Smart Home', path: '/images/electronics/smarthome.jpg' },
  { label: 'Monitor', path: '/images/electronics/monitor.jpg' },
  { label: 'Keyboard', path: '/images/electronics/keyboard-2.jpg' },
];

export const AdminDashboard: React.FC = () => {
  const {
    products,
    orders,
    settings,
    newsletterSubscribers,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    updateSettings,
    resetDemoData,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filters
  const [productQuery, setProductQuery] = useState('');
  const [productCollection, setProductCollection] = useState<string>('all');
  const [orderQuery, setOrderQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Detail & Modal state
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Settings draft
  const [thresholdDraft, setThresholdDraft] = useState(
    String(settings.complimentaryShippingThreshold),
  );
  const [shippingFeeDraft, setShippingFeeDraft] = useState(
    String(settings.standardShippingFee),
  );

  // Product Form State
  const [formState, setFormState] = useState({
    brand: 'Apple',
    model: '',
    name: '',
    sku: '',
    subtitle: '',
    collection: 'smartphones' as CollectionSlug,
    price: '49999',
    compareAtPrice: '54999',
    stock: '10',
    warranty: '1 Year Manufacturer Warranty',
    origin: 'India / Global',
    selectedImages: ['/images/electronics/smartphone.jpg'] as string[],
    description: '',
    badge: 'New Launch' as '' | 'Best Seller' | 'New Launch' | 'Top Deal' | 'Trending' | 'Pro Pick',
    finish: 'Midnight Black',
    specs: [
      { label: 'Processor', value: '' },
      { label: 'RAM / Storage', value: '' },
      { label: 'Display', value: '' },
    ] as { label: string; value: string }[],
  });

  const openAddProductModal = () => {
    setEditingProduct(null);
    setFormState({
      brand: '',
      model: '',
      name: '',
      sku: `VC-EL-${Math.floor(100 + Math.random() * 899)}`,
      subtitle: '',
      collection: 'smartphones',
      price: '49999',
      compareAtPrice: '59999',
      stock: '10',
      warranty: '1 Year Manufacturer Warranty',
      origin: 'India / Global',
      selectedImages: ['/images/electronics/smartphone.jpg'],
      description: '',
      badge: 'New Launch',
      finish: 'Midnight Black',
      specs: [
        { label: 'Processor', value: '' },
        { label: 'RAM', value: '' },
        { label: 'Storage', value: '' },
        { label: 'Display', value: '' },
      ],
    });
    setProductModalOpen(true);
  };

  const openEditProductModal = (product: Product) => {
    setEditingProduct(product);
    setFormState({
      brand: product.brand,
      model: product.model,
      name: product.name,
      sku: product.sku,
      subtitle: product.subtitle,
      collection: product.collection,
      price: String(product.price),
      compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : '',
      stock: String(product.stock),
      warranty: product.warranty,
      origin: product.origin,
      selectedImages: product.images.length ? product.images : ['/images/electronics/smartphone.jpg'],
      description: product.description,
      badge: product.badge ?? '',
      finish: product.selectedDefaultFinish,
      specs: product.specs.length ? product.specs : [{ label: 'Brand', value: product.brand }],
    });
    setProductModalOpen(true);
  };

  const toggleFormImage = (path: string) => {
    setFormState((s) => {
      const exists = s.selectedImages.includes(path);
      if (exists && s.selectedImages.length === 1) return s;
      return {
        ...s,
        selectedImages: exists
          ? s.selectedImages.filter((i) => i !== path)
          : [...s.selectedImages, path],
      };
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const colObj = COLLECTIONS.find((c) => c.slug === formState.collection);
    const priceNum = Math.max(1, Number(formState.price) || 0);
    const compareNum = formState.compareAtPrice ? Number(formState.compareAtPrice) : undefined;
    const stockNum = Math.max(0, Math.round(Number(formState.stock) || 0));
    const cleanSpecs = formState.specs.filter((s) => s.label.trim() && s.value.trim());

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        brand: formState.brand.trim() || editingProduct.brand,
        model: formState.model.trim() || editingProduct.model,
        name: formState.name.trim(),
        sku: formState.sku.trim(),
        subtitle: formState.subtitle.trim() || editingProduct.subtitle,
        collection: formState.collection,
        collectionLabel: colObj?.name ?? editingProduct.collectionLabel,
        price: priceNum,
        compareAtPrice: compareNum && compareNum > priceNum ? compareNum : undefined,
        stock: stockNum,
        warranty: formState.warranty.trim() || editingProduct.warranty,
        origin: formState.origin.trim(),
        images: formState.selectedImages,
        description: formState.description.trim() || editingProduct.description,
        badge: formState.badge || undefined,
        selectedDefaultFinish: formState.finish.trim() || editingProduct.selectedDefaultFinish,
        finishes: editingProduct.finishes.includes(formState.finish.trim())
          ? editingProduct.finishes
          : [formState.finish.trim(), ...editingProduct.finishes],
        specs: cleanSpecs.length ? cleanSpecs : editingProduct.specs,
      });
    } else {
      addProduct({
        sku: formState.sku.trim(),
        slug: `${slugify(formState.brand + '-' + formState.name)}-${Math.floor(10 + Math.random() * 89)}`,
        brand: formState.brand.trim() || 'VoltLab',
        model: formState.model.trim() || formState.sku.trim(),
        name: formState.name.trim(),
        subtitle: formState.subtitle.trim() || 'Flagship electronics edition',
        collection: formState.collection,
        collectionLabel: colObj?.name ?? 'Smartphones',
        price: priceNum,
        compareAtPrice: compareNum && compareNum > priceNum ? compareNum : undefined,
        rating: 4.8,
        reviewCount: 0,
        stock: stockNum,
        warranty: formState.warranty.trim() || '1 Year Manufacturer Warranty',
        origin: formState.origin.trim() || 'India',
        images: formState.selectedImages,
        highlights: cleanSpecs.slice(0, 3).map((s) => `${s.label}: ${s.value}`),
        description:
          formState.description.trim() ||
          'Authentic electronics hardware backed by official manufacturer warranty.',
        editorialNote: 'Insured pan-India express shipping.',
        badge: formState.badge || undefined,
        isBestSeller: formState.badge === 'Best Seller',
        isNewArrival: formState.badge === 'New Launch',
        isTopDeal: formState.badge === 'Top Deal',
        isTrending: formState.badge === 'Trending',
        finishes: [formState.finish.trim() || 'Midnight Black'],
        selectedDefaultFinish: formState.finish.trim() || 'Midnight Black',
        care: 'Follow official manufacturer safety and charging guidelines.',
        specs: cleanSpecs.length
          ? cleanSpecs
          : [{ label: 'Brand', value: formState.brand.trim() || 'VoltLab' }],
      });
    }
    setProductModalOpen(false);
  };

  // Metrics
  const nonCancelledOrders = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled'),
    [orders],
  );
  const totalOrderValue = useMemo(
    () => nonCancelledOrders.reduce((sum, o) => sum + o.total, 0),
    [nonCancelledOrders],
  );
  const pendingCount = useMemo(
    () => orders.filter((o) => o.status === 'Pending' || o.status === 'Confirmed').length,
    [orders],
  );
  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 5),
    [products],
  );

  // Dynamic chart combining historical baseline + live orders
  const collectionChartData = useMemo(() => {
    const totals: Record<string, number> = {};
    COLLECTIONS.forEach((c) => {
      totals[c.shortName] = 0;
    });
    nonCancelledOrders.forEach((order) => {
      order.items.forEach((item) => {
        const col = COLLECTIONS.find((c) => c.name === item.collectionLabel);
        const key = col ? col.shortName : 'Other';
        totals[key] = (totals[key] ?? 0) + item.unitPrice * item.quantity;
      });
    });
    return COLLECTIONS.map((c) => ({
      name: c.shortName,
      value: totals[c.shortName] ?? 0,
    }));
  }, [nonCancelledOrders]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCol = productCollection === 'all' || p.collection === productCollection;
      const q = productQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return matchCol && matchQ;
    });
  }, [products, productCollection, productQuery]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
      const q = orderQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.address.fullName.toLowerCase().includes(q) ||
        o.address.city.toLowerCase().includes(q) ||
        o.address.email.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [orders, orderStatusFilter, orderQuery]);

  const clients = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        email: string;
        city: string;
        country: string;
        orderCount: number;
        totalSpent: number;
        lastOrder: string;
      }
    >();
    orders.forEach((o) => {
      const key = o.address.email.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.orderCount += 1;
        existing.totalSpent += o.status === 'Cancelled' ? 0 : o.total;
        if (o.createdAt > existing.lastOrder) existing.lastOrder = o.createdAt;
      } else {
        map.set(key, {
          name: o.address.fullName,
          email: o.address.email,
          city: o.address.city,
          country: o.address.country,
          orderCount: 1,
          totalSpent: o.status === 'Cancelled' ? 0 : o.total,
          lastOrder: o.createdAt,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [orders]);

  const selectedOrder: Order | undefined = orders.find((o) => o.id === selectedOrderId);

  const navItems: { key: AdminTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { key: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.4} /> },
    { key: 'products', label: 'Catalog & Stock', icon: <Package className="w-4 h-4" strokeWidth={1.4} />, count: products.length },
    { key: 'orders', label: 'Orders', icon: <ShoppingBag className="w-4 h-4" strokeWidth={1.4} />, count: pendingCount || undefined },
    { key: 'clients', label: 'Client Directory', icon: <Users className="w-4 h-4" strokeWidth={1.4} />, count: clients.length },
    { key: 'settings', label: 'Store Settings', icon: <Settings className="w-4 h-4" strokeWidth={1.4} /> },
  ];

  const handleExportOrders = () => {
    exportToCsv(
      'volt-core-orders.csv',
      orders.map((o) => ({
        OrderNumber: o.orderNumber,
        Date: formatDate(o.createdAt),
        Client: o.address.fullName,
        Email: o.address.email,
        City: o.address.city,
        Country: o.address.country,
        Status: o.status,
        Items: o.items.reduce((s, i) => s + i.quantity, 0),
        TotalUSD: o.total,
      })),
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F2FF] text-[#171629] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 xl:w-[272px] shrink-0 bg-[#171629] text-[#E9E2FF] flex-col sticky top-0 h-screen border-r border-[#322F54]">
        <div className="px-7 py-8 border-b border-[#F1EBDD]/10">
          <Link to="/" className="block group">
            <span className="font-serif text-[22px] tracking-[0.2em] text-[#F8F5EF] block leading-none">
              VOLT <span className="text-[#C5F85C]">&amp;</span> CORE
            </span>
            <span className="text-[9px] tracking-[0.26em] uppercase text-[#BFC5BE] block mt-2">
              Electronics Admin
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1" aria-label="Admin navigation">
          {navItems.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`w-full flex items-center justify-between px-4 py-3 text-[12px] tracking-[0.08em] transition-colors border-l-2 ${
                  active
                    ? 'border-[#B49A68] bg-[#263C32] text-[#F8F5EF]'
                    : 'border-transparent text-[#C7CBC4] hover:text-[#F8F5EF] hover:bg-[#263C32]/50'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {item.count !== undefined && (
                  <span
                    className={`text-[10px] tabular-nums px-1.5 py-0.5 ${
                      item.key === 'orders' && pendingCount > 0
                        ? 'bg-[#B49A68] text-[#1D2E26] font-medium'
                        : 'text-[#9DA59C]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-5 border-t border-[#F1EBDD]/10 space-y-3">
          <Link
            to="/"
            className="w-full py-2.5 px-4 border border-[#F1EBDD]/20 hover:border-[#B49A68] text-[10px] tracking-[0.18em] uppercase text-[#F1EBDD] flex items-center justify-center gap-2 transition-colors"
          >
            View Storefront
            <ExternalLink className="w-3 h-3" strokeWidth={1.4} />
          </Link>
          <p className="text-[10px] text-[#9DA59C] text-center tracking-[0.08em]">
            Bengaluru Dispatch Desk
          </p>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-[#252522]/50"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 w-72 bg-[#1D2E26] text-[#F1EBDD] flex flex-col"
            >
              <div className="px-6 py-6 flex items-center justify-between border-b border-[#F1EBDD]/10">
                <span className="font-serif text-[20px] tracking-[0.2em]">VOLT &amp; CORE</span>
                <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
                  <X className="w-5 h-5" strokeWidth={1.4} />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setTab(item.key);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 text-[12px] tracking-[0.08em] border-l-2 ${
                      tab === item.key
                        ? 'border-[#B49A68] bg-[#263C32] text-[#F8F5EF]'
                        : 'border-transparent text-[#C7CBC4]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.count !== undefined && <span className="text-[10px] tabular-nums">{item.count}</span>}
                  </button>
                ))}
              </nav>
              <div className="p-4 border-t border-[#F1EBDD]/10">
                <Link
                  to="/"
                  className="w-full py-3 border border-[#F1EBDD]/20 text-[10px] tracking-[0.18em] uppercase flex items-center justify-center gap-2"
                >
                  Return to Storefront
                  <ExternalLink className="w-3 h-3" strokeWidth={1.4} />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Admin Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-[72px] bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#DDD5C4] px-5 md:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden p-1.5 text-[#252522]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>
            <div className="truncate">
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#B49A68]">
                Atelier Control
              </p>
              <h1 className="font-serif text-[26px] leading-none text-[#252522] capitalize mt-0.5">
                {navItems.find((n) => n.key === tab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {tab === 'orders' && (
              <button
                type="button"
                onClick={handleExportOrders}
                className="hidden sm:inline-flex items-center gap-2 h-9 px-3.5 border border-[#C9BFAA] hover:border-[#252522] text-[10px] tracking-[0.16em] uppercase text-[#252522] transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.4} />
                Export CSV
              </button>
            )}
            <button
              type="button"
              onClick={openAddProductModal}
              className="inline-flex items-center gap-2 h-9 px-4 bg-[#263C32] hover:bg-[#1D2E26] text-[#F8F5EF] text-[10px] tracking-[0.16em] uppercase transition-colors"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Add Object</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 md:p-8 lg:p-10 max-w-[1400px] w-full mx-auto space-y-8">
          {/* TAB 1: OVERVIEW */}
          {tab === 'overview' && (
            <>
              {/* KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div className="bg-[#FFFFFF] border border-[#DDD5C4] p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078]">
                      Active Order Value
                    </p>
                    <ArrowUpRight className="w-4 h-4 text-[#B49A68]" strokeWidth={1.4} />
                  </div>
                  <p className="font-serif text-[38px] text-[#252522] tabular-nums leading-none mt-4">
                    {formatCurrency(totalOrderValue)}
                  </p>
                  <p className="text-[11px] text-[#263C32] mt-2.5">
                    {nonCancelledOrders.length} active studio reservations
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#DDD5C4] p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078]">
                    Awaiting Dispatch
                  </p>
                  <p className="font-serif text-[38px] text-[#252522] tabular-nums leading-none mt-4">
                    {pendingCount}
                  </p>
                  <p className="text-[11px] text-[#656058] mt-2.5">
                    Pending or confirmed orders
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#DDD5C4] p-6">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078]">
                    Catalog Objects
                  </p>
                  <p className="font-serif text-[38px] text-[#252522] tabular-nums leading-none mt-4">
                    {products.length}
                  </p>
                  <p className="text-[11px] text-[#656058] mt-2.5">
                    Across {COLLECTIONS.length} house collections
                  </p>
                </div>

                <div className="bg-[#FFFFFF] border border-[#DDD5C4] p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078]">
                      Low Stock Alerts
                    </p>
                    {lowStockProducts.length > 0 && (
                      <AlertTriangle className="w-4 h-4 text-[#B49A68]" strokeWidth={1.4} />
                    )}
                  </div>
                  <p className="font-serif text-[38px] text-[#252522] tabular-nums leading-none mt-4">
                    {lowStockProducts.length}
                  </p>
                  <p className="text-[11px] text-[#656058] mt-2.5">
                    Pieces with 5 or fewer units
                  </p>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7 bg-[#FFFFFF] border border-[#DDD5C4] p-6 md:p-7">
                  <div className="flex items-baseline justify-between mb-6 pb-4 border-b border-[#DDD5C4]/80">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A68]">
                        Six-Month Performance
                      </p>
                      <h2 className="font-serif text-[25px] text-[#252522] mt-0.5">
                        Monthly Reservation Value
                      </h2>
                    </div>
                    <span className="text-[11px] text-[#656058] tabular-nums">INR (₹)</span>
                  </div>
                  <div className="h-[260px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={REVENUE_HISTORY} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
                        <defs>
                          <linearGradient id="hvForest" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#4263FF" stopOpacity={0.32} />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="2 4" stroke="#E5DEC9" vertical={false} />
                        <XAxis
                          dataKey="month"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#656058', fontSize: 11 }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#656058', fontSize: 11 }}
                          tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#252522',
                            border: '1px solid #B49A68',
                            borderRadius: 0,
                            color: '#F8F5EF',
                            fontSize: 12,
                          }}
                          formatter={(value) => [formatCurrency(Number(value ?? 0)), 'Order Value']}
                        />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#4263FF"
                          strokeWidth={2.5}
                          fill="url(#hvForest)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="xl:col-span-5 bg-[#FFFFFF] border border-[#DDD5C4] p-6 md:p-7">
                  <div className="mb-6 pb-4 border-b border-[#DDD5C4]/80">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A68]">
                      Active Ledger
                    </p>
                    <h2 className="font-serif text-[25px] text-[#252522] mt-0.5">
                      Order Value by Collection
                    </h2>
                  </div>
                  <div className="h-[260px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={collectionChartData} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="2 4" stroke="#E5DEC9" vertical={false} />
                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#656058', fontSize: 11 }}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#656058', fontSize: 11 }}
                          tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#252522',
                            border: '1px solid #B49A68',
                            borderRadius: 0,
                            color: '#F8F5EF',
                            fontSize: 12,
                          }}
                          formatter={(value) => [formatCurrency(Number(value ?? 0)), 'Value']}
                        />
                        <Bar dataKey="value" fill="#8B5CF6" radius={[8, 8, 0, 0]} maxBarSize={42} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Recent Orders & Low Stock */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-8 bg-[#FFFFFF] border border-[#DDD5C4]">
                  <div className="px-6 py-5 border-b border-[#DDD5C4] flex items-center justify-between">
                    <h2 className="font-serif text-[24px] text-[#252522]">Recent Orders</h2>
                    <button
                      type="button"
                      onClick={() => setTab('orders')}
                      className="text-[10px] tracking-[0.18em] uppercase text-[#263C32] hover:underline"
                    >
                      View All Orders
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13px]">
                      <thead>
                        <tr className="bg-[#F1EBDD]/70 text-[10px] tracking-[0.18em] uppercase text-[#656058] border-b border-[#DDD5C4]">
                          <th className="py-3 px-6 font-medium">Reference</th>
                          <th className="py-3 px-4 font-medium">Client</th>
                          <th className="py-3 px-4 font-medium">Date</th>
                          <th className="py-3 px-4 font-medium">Status</th>
                          <th className="py-3 px-6 font-medium text-right">Value</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DDD5C4]/70">
                        {orders.slice(0, 5).map((order) => (
                          <tr
                            key={order.id}
                            onClick={() => setSelectedOrderId(order.id)}
                            className="hover:bg-[#F8F5EF] cursor-pointer transition-colors"
                          >
                            <td className="py-3.5 px-6 font-medium tabular-nums text-[#252522]">
                              {order.orderNumber}
                            </td>
                            <td className="py-3.5 px-4 text-[#252522]">
                              {order.address.fullName}
                              <span className="block text-[11px] text-[#858078]">
                                {order.address.city}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-[#656058] tabular-nums whitespace-nowrap">
                              {formatDate(order.createdAt)}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`inline-block px-2.5 py-0.5 text-[10px] tracking-[0.12em] uppercase border ${getOrderStatusBadgeClasses(
                                  order.status,
                                )}`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-6 text-right tabular-nums text-[#252522]">
                              {formatCurrency(order.total)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="xl:col-span-4 bg-[#FFFFFF] border border-[#DDD5C4]">
                  <div className="px-6 py-5 border-b border-[#DDD5C4] flex items-center justify-between">
                    <h2 className="font-serif text-[24px] text-[#252522]">Stock Watch</h2>
                    <button
                      type="button"
                      onClick={() => setTab('products')}
                      className="text-[10px] tracking-[0.18em] uppercase text-[#263C32] hover:underline"
                    >
                      Inventory
                    </button>
                  </div>
                  <div className="p-6 space-y-4">
                    {lowStockProducts.length === 0 ? (
                      <p className="text-[13px] text-[#656058] font-light">
                        All catalog pieces are comfortably stocked.
                      </p>
                    ) : (
                      lowStockProducts.map((p) => (
                        <div key={p.id} className="flex items-center gap-3.5 pb-4 border-b border-[#DDD5C4]/70 last:border-0 last:pb-0">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-12 h-16 object-cover border border-[#DDD5C4] bg-[#EDE6D7] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-serif text-[17px] leading-snug text-[#252522] truncate">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-[#B49A68] tabular-nums mt-0.5">
                              {p.stock} remaining
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => updateProduct(p.id, { stock: p.stock + 5 })}
                            className="px-2.5 py-1.5 border border-[#C9BFAA] hover:border-[#263C32] text-[10px] tracking-[0.12em] uppercase text-[#252522] shrink-0"
                          >
                            +5 Units
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: PRODUCTS */}
          {tab === 'products' && (
            <div className="bg-[#FFFFFF] border border-[#DDD5C4]">
              <div className="p-5 md:p-6 border-b border-[#DDD5C4] flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-[#858078] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.4} />
                  <input
                    type="search"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="Search title, SKU, or origin..."
                    className="w-full h-10 pl-10 pr-4 bg-[#F8F5EF] border border-[#C9BFAA] text-[13px] focus:border-[#263C32] focus:outline-none"
                  />
                </div>
                <select
                  value={productCollection}
                  onChange={(e) => setProductCollection(e.target.value)}
                  className="h-10 px-3.5 bg-[#F8F5EF] border border-[#C9BFAA] text-[11px] tracking-[0.12em] uppercase focus:border-[#263C32] focus:outline-none"
                >
                  <option value="all">All Collections</option>
                  {COLLECTIONS.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="bg-[#F1EBDD]/70 text-[10px] tracking-[0.18em] uppercase text-[#656058] border-b border-[#DDD5C4]">
                      <th className="py-3 px-6 font-medium">Object</th>
                      <th className="py-3 px-4 font-medium">SKU</th>
                      <th className="py-3 px-4 font-medium">Collection</th>
                      <th className="py-3 px-4 font-medium">Availability</th>
                      <th className="py-3 px-4 font-medium text-right">Stock</th>
                      <th className="py-3 px-4 font-medium text-right">Price</th>
                      <th className="py-3 px-6 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD5C4]/70">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-[#F8F5EF]/70 transition-colors">
                        <td className="py-3.5 px-6">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-11 h-14 object-cover border border-[#DDD5C4] bg-[#EDE6D7] shrink-0"
                            />
                            <div className="min-w-0">
                              <Link
                                to={`/product/${product.slug}`}
                                className="font-serif text-[18px] text-[#252522] hover:text-[#263C32] block truncate"
                              >
                                {product.name}
                              </Link>
                              <span className="text-[11px] text-[#858078]">{product.origin}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#656058] tabular-nums whitespace-nowrap text-[12px]">
                          {product.sku}
                        </td>
                        <td className="py-3.5 px-4 text-[#656058] whitespace-nowrap">
                          {product.collectionLabel}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#252522]">
                            <span className={`w-1.5 h-1.5 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
                            {getAvailabilityLabel(product.availability, product.stock)}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right tabular-nums text-[#252522]">
                          {product.stock}
                        </td>
                        <td className="py-3.5 px-4 text-right tabular-nums text-[#252522]">
                          {formatCurrency(product.price)}
                        </td>
                        <td className="py-3.5 px-6 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(product)}
                            aria-label={`Edit ${product.name}`}
                            className="p-1.5 text-[#656058] hover:text-[#263C32] mr-1"
                          >
                            <Edit3 className="w-4 h-4" strokeWidth={1.4} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="p-1.5 text-[#656058] hover:text-[#7A342E]"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.4} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS */}
          {tab === 'orders' && (
            <div className="bg-[#FFFFFF] border border-[#DDD5C4]">
              <div className="p-5 md:p-6 border-b border-[#DDD5C4] flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-[#858078] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.4} />
                  <input
                    type="search"
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                    placeholder="Search reference, client, or city..."
                    className="w-full h-10 pl-10 pr-4 bg-[#F8F5EF] border border-[#C9BFAA] text-[13px] focus:border-[#263C32] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {['all', ...ORDER_STATUSES].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase border transition-colors ${
                        orderStatusFilter === st
                          ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                          : 'border-[#C9BFAA] text-[#656058] hover:border-[#252522]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="bg-[#F1EBDD]/70 text-[10px] tracking-[0.18em] uppercase text-[#656058] border-b border-[#DDD5C4]">
                      <th className="py-3 px-6 font-medium">Reference</th>
                      <th className="py-3 px-4 font-medium">Recipient</th>
                      <th className="py-3 px-4 font-medium">Destination</th>
                      <th className="py-3 px-4 font-medium">Items</th>
                      <th className="py-3 px-4 font-medium">Date</th>
                      <th className="py-3 px-4 font-medium">Status</th>
                      <th className="py-3 px-6 font-medium text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD5C4]/70">
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        onClick={() => setSelectedOrderId(order.id)}
                        className="hover:bg-[#F8F5EF] cursor-pointer transition-colors"
                      >
                        <td className="py-4 px-6 font-medium tabular-nums text-[#252522]">
                          {order.orderNumber}
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-[#252522] block">{order.address.fullName}</span>
                          <span className="text-[11px] text-[#858078]">{order.address.email}</span>
                        </td>
                        <td className="py-4 px-4 text-[#656058] whitespace-nowrap">
                          {order.address.city}, {order.address.country}
                        </td>
                        <td className="py-4 px-4 text-[#656058] tabular-nums">
                          {order.items.reduce((s, i) => s + i.quantity, 0)}
                        </td>
                        <td className="py-4 px-4 text-[#656058] tabular-nums whitespace-nowrap">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                          <select
                            aria-label={`Status for ${order.orderNumber}`}
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className={`px-2 py-1 text-[10px] tracking-[0.12em] uppercase border focus:outline-none ${getOrderStatusBadgeClasses(
                              order.status,
                            )}`}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-4 px-6 text-right tabular-nums text-[#252522]">
                          {formatCurrency(order.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: CLIENTS */}
          {tab === 'clients' && (
            <div className="bg-[#FFFFFF] border border-[#DDD5C4]">
              <div className="px-6 py-5 border-b border-[#DDD5C4]">
                <h2 className="font-serif text-[24px] text-[#252522]">Client Directory</h2>
                <p className="text-[12px] text-[#656058] font-light mt-0.5">
                  Automatically compiled from confirmed studio reservations.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="bg-[#F1EBDD]/70 text-[10px] tracking-[0.18em] uppercase text-[#656058] border-b border-[#DDD5C4]">
                      <th className="py-3 px-6 font-medium">Client</th>
                      <th className="py-3 px-4 font-medium">Location</th>
                      <th className="py-3 px-4 font-medium text-right">Orders</th>
                      <th className="py-3 px-4 font-medium">Last Reservation</th>
                      <th className="py-3 px-6 font-medium text-right">Total Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD5C4]/70">
                    {clients.map((c) => (
                      <tr key={c.email} className="hover:bg-[#F8F5EF]/70">
                        <td className="py-4 px-6">
                          <span className="font-serif text-[18px] text-[#252522] block">{c.name}</span>
                          <span className="text-[11px] text-[#858078]">{c.email}</span>
                        </td>
                        <td className="py-4 px-4 text-[#656058]">
                          {c.city}, {c.country}
                        </td>
                        <td className="py-4 px-4 text-right tabular-nums text-[#252522]">
                          {c.orderCount}
                        </td>
                        <td className="py-4 px-4 text-[#656058] tabular-nums">
                          {formatDate(c.lastOrder)}
                        </td>
                        <td className="py-4 px-6 text-right tabular-nums text-[#252522]">
                          {formatCurrency(c.totalSpent)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DDD5C4] p-7 space-y-6">
                <div className="pb-4 border-b border-[#DDD5C4]">
                  <h2 className="font-serif text-[26px] text-[#252522]">Courier &amp; Storefront Settings</h2>
                  <p className="text-[12px] text-[#656058] font-light mt-1">
                    Updates apply immediately to the shopping bag and checkout calculator.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                      Free Shipping Threshold (INR)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={thresholdDraft}
                      onChange={(e) => setThresholdDraft(e.target.value)}
                      className="w-full h-11 px-4 bg-[#F8F5EF] border border-[#C9BFAA] text-[14px] tabular-nums focus:border-[#263C32] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                      Standard Courier Fee (INR)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={shippingFeeDraft}
                      onChange={(e) => setShippingFeeDraft(e.target.value)}
                      className="w-full h-11 px-4 bg-[#F8F5EF] border border-[#C9BFAA] text-[14px] tabular-nums focus:border-[#263C32] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    updateSettings({
                      complimentaryShippingThreshold: Math.max(0, Number(thresholdDraft) || 999),
                      standardShippingFee: Math.max(0, Number(shippingFeeDraft) || 149),
                    })
                  }
                  className="px-7 py-3 bg-[#263C32] hover:bg-[#1D2E26] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
                >
                  Save Preferences
                </button>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#FFFFFF] border border-[#DDD5C4] p-7">
                  <h2 className="font-serif text-[24px] text-[#252522]">Journal Subscribers</h2>
                  <p className="font-serif text-[40px] text-[#263C32] tabular-nums leading-none mt-3">
                    {newsletterSubscribers.length}
                  </p>
                  <p className="text-[12px] text-[#656058] font-light mt-2">
                    New subscriptions captured from the storefront newsletter appear here.
                  </p>
                  {newsletterSubscribers.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-[#DDD5C4] space-y-1.5 text-[12px] text-[#252522]">
                      {newsletterSubscribers.map((email) => (
                        <li key={email}>{email}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-[#F1EBDD] border border-[#C9BFAA] p-7 space-y-3">
                  <h2 className="font-serif text-[22px] text-[#252522]">Archive Maintenance</h2>
                  <p className="text-[12px] text-[#656058] font-light leading-relaxed">
                    Restore the seeded catalog of 14 electronics products across 12 categories and sample INR orders in local storage.
                  </p>
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#7A342E]/40 text-[#7A342E] hover:bg-[#7A342E] hover:text-[#F8F5EF] text-[10px] tracking-[0.16em] uppercase transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.4} />
                    Reset Demo Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Order Detail Drawer */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
              className="fixed inset-0 bg-[#252522]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-[#F8F5EF] border-l border-[#DDD5C4] flex flex-col overflow-y-auto"
            >
              <div className="p-6 border-b border-[#DDD5C4] flex items-center justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A68]">
                    Order Ledger
                  </p>
                  <h2 className="font-serif text-[26px] text-[#252522] tabular-nums">
                    {selectedOrder.orderNumber}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrderId(null)}
                  aria-label="Close order details"
                  className="p-1.5 text-[#252522]"
                >
                  <X className="w-5 h-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="p-6 space-y-6 flex-1">
                <div>
                  <label className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Fulfillment Status
                  </label>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) =>
                      updateOrderStatus(selectedOrder.id, e.target.value as OrderStatus)
                    }
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[12px] tracking-[0.12em] uppercase focus:border-[#263C32] focus:outline-none"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div className="p-4 bg-[#FFFFFF] border border-[#DDD5C4] text-[13px] space-y-1">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#858078] mb-2">
                    Delivery Address
                  </p>
                  <p className="font-medium text-[#252522]">{selectedOrder.address.fullName}</p>
                  <p className="text-[#656058] font-light">
                    {selectedOrder.address.street}
                    {selectedOrder.address.apartment ? `, ${selectedOrder.address.apartment}` : ''}
                  </p>
                  <p className="text-[#656058] font-light">
                    {selectedOrder.address.city}, {selectedOrder.address.state}{' '}
                    {selectedOrder.address.postalCode}
                  </p>
                  <p className="text-[#656058] font-light">{selectedOrder.address.country}</p>
                  <p className="text-[#656058] text-[12px] pt-1.5">
                    {selectedOrder.address.email} · {selectedOrder.address.phone}
                  </p>
                </div>

                {selectedOrder.address.giftMessage && (
                  <div className="p-4 bg-[#F1EBDD] border border-[#DDD5C4]">
                    <p className="text-[10px] tracking-[0.18em] uppercase text-[#858078] mb-1">
                      Gift Card Note
                    </p>
                    <p className="font-serif italic text-[17px] text-[#252522]">
                      &ldquo;{selectedOrder.address.giftMessage}&rdquo;
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#858078] mb-3">
                    Objects ({selectedOrder.items.length})
                  </p>
                  <ul className="divide-y divide-[#DDD5C4]">
                    {selectedOrder.items.map((item) => (
                      <li key={`${item.productId}-${item.finish}`} className="py-3 flex gap-3 items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-16 object-cover border border-[#DDD5C4] bg-[#EDE6D7]"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-[17px] text-[#252522] leading-snug">{item.name}</p>
                          <p className="text-[11px] text-[#656058]">
                            {item.finish} · Qty {item.quantity}
                          </p>
                        </div>
                        <span className="text-[13px] tabular-nums text-[#252522]">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#C9BFAA] flex justify-between items-baseline">
                  <span className="text-[11px] tracking-[0.18em] uppercase text-[#656058]">
                    Total Order Value
                  </span>
                  <span className="font-serif text-[30px] text-[#252522] tabular-nums">
                    {formatCurrency(selectedOrder.total)}
                  </span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {productModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProductModalOpen(false)}
              className="fixed inset-0 bg-[#252522]/55 backdrop-blur-[2px]"
            />
            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onSubmit={handleSaveProduct}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F8F5EF] border border-[#DDD5C4] p-7 md:p-9 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#DDD5C4]">
                <h2 className="font-serif text-[30px] text-[#252522]">
                  {editingProduct ? 'Edit Catalog Object' : 'Add New Object'}
                </h2>
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" strokeWidth={1.4} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Brand *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.brand}
                    onChange={(e) => setFormState((s) => ({ ...s, brand: e.target.value }))}
                    placeholder="e.g. Apple, Sony, Samsung"
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Model Number
                  </label>
                  <input
                    type="text"
                    value={formState.model}
                    onChange={(e) => setFormState((s) => ({ ...s, model: e.target.value }))}
                    placeholder="e.g. SM-S938B"
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Product Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    SKU *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.sku}
                    onChange={(e) => setFormState((s) => ({ ...s, sku: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Electronics Category
                  </label>
                  <select
                    value={formState.collection}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, collection: e.target.value as CollectionSlug }))
                    }
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#4263FF] focus:outline-none"
                  >
                    {COLLECTIONS.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Sale Price (INR ₹) *
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={formState.price}
                    onChange={(e) => setFormState((s) => ({ ...s, price: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] tabular-nums focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    MRP / Compare Price (INR ₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formState.compareAtPrice}
                    onChange={(e) => setFormState((s) => ({ ...s, compareAtPrice: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] tabular-nums focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Stock Quantity *
                  </label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={formState.stock}
                    onChange={(e) => setFormState((s) => ({ ...s, stock: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] tabular-nums focus:border-[#4263FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Badge
                  </label>
                  <select
                    value={formState.badge}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        badge: e.target.value as typeof formState.badge,
                      }))
                    }
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#4263FF] focus:outline-none"
                  >
                    <option value="">None</option>
                    <option value="Best Seller">Best Seller</option>
                    <option value="New Launch">New Launch</option>
                    <option value="Top Deal">Top Deal</option>
                    <option value="Trending">Trending</option>
                    <option value="Pro Pick">Pro Pick</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Product Images (Click to select multiple — {formState.selectedImages.length} chosen)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {STUDIO_IMAGES.map((img) => {
                      const picked = formState.selectedImages.includes(img.path);
                      return (
                        <button
                          key={img.path}
                          type="button"
                          onClick={() => toggleFormImage(img.path)}
                          className={`w-12 h-14 overflow-hidden border-2 transition-all ${
                            picked
                              ? 'border-[#4263FF] ring-2 ring-[#4263FF]/30 scale-105'
                              : 'border-[#DDD5C4] opacity-65 hover:opacity-100'
                          }`}
                          title={img.label}
                        >
                          <img src={img.path} alt={img.label} className="w-full h-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Hardware Specifications
                  </label>
                  <div className="space-y-2">
                    {formState.specs.map((spec, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={spec.label}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              specs: s.specs.map((item, i) =>
                                i === idx ? { ...item, label: e.target.value } : item,
                              ),
                            }))
                          }
                          placeholder="Attribute (e.g. RAM)"
                          className="w-2/5 h-9 px-3 bg-[#FFFFFF] border border-[#C9BFAA] text-[12px]"
                        />
                        <input
                          type="text"
                          value={spec.value}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              specs: s.specs.map((item, i) =>
                                i === idx ? { ...item, value: e.target.value } : item,
                              ),
                            }))
                          }
                          placeholder="Value (e.g. 16 GB LPDDR5X)"
                          className="flex-1 h-9 px-3 bg-[#FFFFFF] border border-[#C9BFAA] text-[12px]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormState((s) => ({
                              ...s,
                              specs: s.specs.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="Remove spec row"
                          className="px-2 text-[#858078] hover:text-[#7A342E]"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setFormState((s) => ({
                          ...s,
                          specs: [...s.specs, { label: '', value: '' }],
                        }))
                      }
                      className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4263FF] hover:underline"
                    >
                      + Add Specification Row
                    </button>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Warranty
                  </label>
                  <input
                    type="text"
                    value={formState.warranty}
                    onChange={(e) => setFormState((s) => ({ ...s, warranty: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Short Spec Subtitle
                  </label>
                  <input
                    type="text"
                    value={formState.subtitle}
                    onChange={(e) => setFormState((s) => ({ ...s, subtitle: e.target.value }))}
                    className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={formState.description}
                    onChange={(e) => setFormState((s) => ({ ...s, description: e.target.value }))}
                    className="w-full p-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#DDD5C4] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-6 py-3 border border-[#C9BFAA] text-[10px] tracking-[0.18em] uppercase text-[#252522]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 bg-[#263C32] hover:bg-[#1D2E26] text-[#F8F5EF] text-[10px] tracking-[0.18em] uppercase transition-colors"
                >
                  {editingProduct ? 'Save Changes' : 'Create Object'}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Dialog */}
      <AnimatePresence>
        {confirmDeleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDeleteId(null)}
              className="fixed inset-0 bg-[#252522]/50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative bg-[#F8F5EF] border border-[#DDD5C4] p-7 max-w-sm w-full space-y-5"
            >
              <h2 className="font-serif text-[26px] text-[#252522]">Remove Object?</h2>
              <p className="text-[13px] text-[#656058] font-light leading-relaxed">
                This will remove the piece from the live storefront catalog, shopping bags, and wishlists.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="px-5 py-2.5 border border-[#C9BFAA] text-[10px] tracking-[0.16em] uppercase"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteProduct(confirmDeleteId);
                    setConfirmDeleteId(null);
                  }}
                  className="px-5 py-2.5 bg-[#7A342E] text-[#F8F5EF] text-[10px] tracking-[0.16em] uppercase"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ToastContainer />
    </div>
  );
};
