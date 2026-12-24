import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';
import { AnnouncementBar } from './AnnouncementBar';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';

export const Header: React.FC = () => {
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [openMenusForPath, setOpenMenusForPath] = useState<{
    path: string;
    mega: boolean;
    mobile: boolean;
  }>({ path: '', mega: false, mobile: false });
  const location = useLocation();
  const megaOpen = openMenusForPath.path === location.pathname && openMenusForPath.mega;
  const mobileOpen = openMenusForPath.path === location.pathname && openMenusForPath.mobile;

  const setMegaOpen = (val: boolean | ((o: boolean) => boolean)) =>
    setOpenMenusForPath((prev) => {
      const current = prev.path === location.pathname ? prev.mega : false;
      return {
        path: location.pathname,
        mega: typeof val === 'function' ? val(current) : val,
        mobile: false,
      };
    });
  const setMobileOpen = (val: boolean) =>
    setOpenMenusForPath({ path: location.pathname, mega: false, mobile: val });

  const [bagPulse, setBagPulse] = useState(false);
  const prevCartCount = useRef(cartCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (cartCount > prevCartCount.current) {
      const t1 = window.setTimeout(() => setBagPulse(true), 0);
      const t2 = window.setTimeout(() => setBagPulse(false), 600);
      prevCartCount.current = cartCount;
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isNavActive = (path: string) => location.pathname === path;

  return (
    <>
      <div className="sticky top-0 z-50 w-full no-print">
        <AnnouncementBar />
        <header
          onMouseLeave={() => setMegaOpen(false)}
          className={`relative w-full transition-all duration-300 border-b ${
            scrolled
              ? 'bg-[#FFFFFF]/92 backdrop-blur-xl border-[#E4E0F0] shadow-[0_10px_36px_-22px_rgba(23,22,41,0.3)]'
              : 'bg-[#FFFFFF]/96 backdrop-blur-md border-[#E4E0F0]'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-12 h-[72px] flex items-center justify-between gap-4">
            {/* Left: Mobile toggle + Logo */}
            <div className="flex items-center gap-3 md:gap-6">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden w-10 h-10 rounded-full bg-[#F5F2FF] flex items-center justify-center text-[#171629]"
              >
                <Menu className="w-5 h-5" strokeWidth={1.8} />
              </button>

              <Link to="/" className="flex items-center gap-2.5 group shrink-0">
                <span className="w-8 h-8 rounded-[10px] bg-electric-gradient flex items-center justify-center text-[#FFFFFF] font-display font-bold text-[15px] shadow-[0_6px_18px_-4px_rgba(66,99,255,0.55)]">
                  V
                </span>
                <span className="font-display font-bold text-[19px] sm:text-[21px] tracking-[-0.03em] text-[#171629] group-hover:text-[#4263FF] transition-colors">
                  VOLT<span className="text-[#FF4FA3]">&amp;</span>CORE
                </span>
              </Link>
            </div>

            {/* Center: Pill Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 bg-[#F5F2FF] p-1.5 rounded-full border border-[#E4E0F0]"
            >
              <div onMouseEnter={() => setMegaOpen(true)} className="relative">
                <button
                  type="button"
                  onClick={() => setMegaOpen((o) => !o)}
                  aria-expanded={megaOpen}
                  className={`px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase inline-flex items-center gap-1 transition-colors ${
                    megaOpen ? 'bg-[#171629] text-[#FFFFFF]' : 'text-[#171629] hover:text-[#4263FF]'
                  }`}
                >
                  Shop
                  <ChevronDown className={`w-3 h-3 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <Link
                to="/#playground"
                onClick={() => {
                  if (location.pathname === '/') {
                    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase text-[#171629] hover:text-[#4263FF] inline-flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3 h-3 text-[#FF4FA3]" strokeWidth={2} />
                Playground
              </Link>

              <Link
                to="/shop?filter=new"
                className="relative px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase text-[#171629] hover:text-[#4263FF] transition-colors"
              >
                Drops
              </Link>

              <Link
                to="/story"
                className={`relative px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  isNavActive('/story') ? 'text-[#FFFFFF]' : 'text-[#171629] hover:text-[#4263FF]'
                }`}
              >
                {isNavActive('/story') && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-[#171629]"
                  />
                )}
                <span className="relative z-10">Story</span>
              </Link>
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-[#E4E0F0] hover:border-[#4263FF] text-[10px] font-bold tracking-[0.12em] uppercase text-[#5C5975] hover:text-[#4263FF] transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5" strokeWidth={1.8} />
                Admin
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalog"
                className="w-10 h-10 rounded-full bg-[#F5F2FF] hover:bg-[#E9E2FF] text-[#171629] flex items-center justify-center transition-colors"
              >
                <Search className="w-[17px] h-[17px]" strokeWidth={1.8} />
              </button>

              <Link
                to="/wishlist"
                aria-label={`Wishlist (${wishlist.length})`}
                className="relative w-10 h-10 rounded-full bg-[#F5F2FF] hover:bg-[#FFE3F0] text-[#171629] hover:text-[#FF4FA3] flex items-center justify-center transition-colors"
              >
                <Heart className="w-[17px] h-[17px]" strokeWidth={1.8} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FF4FA3] text-[#FFFFFF] text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={`Open shopping bag (${cartCount})`}
                className="relative h-10 px-4 rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] flex items-center gap-2 transition-colors"
              >
                <motion.span
                  animate={bagPulse ? { scale: [1, 1.32, 0.92, 1] } : { scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="inline-flex"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
                </motion.span>
                <span className="hidden sm:inline text-[11px] font-bold tracking-[0.12em] uppercase">
                  Bag
                </span>
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Animated Mega Menu */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block absolute inset-x-0 top-full bg-[#FFFFFF]/96 backdrop-blur-xl border-b border-[#E4E0F0] shadow-[0_32px_70px_-30px_rgba(23,22,41,0.3)] z-40"
              >
                <div className="max-w-[1440px] mx-auto px-12 py-9 grid grid-cols-12 gap-8">
                  <div className="col-span-3 space-y-3 pr-6 border-r border-[#E4E0F0]">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#8B5CF6]">
                      Explore
                    </p>
                    {[
                      { to: '/shop', label: 'All Objects' },
                      { to: '/shop?filter=bestsellers', label: 'Best Sellers' },
                      { to: '/shop?filter=new', label: 'New Arrivals' },
                    ].map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        className="font-display text-[20px] font-semibold text-[#171629] hover:text-[#4263FF] flex items-center justify-between py-1 group"
                      >
                        {l.label}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      </Link>
                    ))}
                  </div>

                  <div className="col-span-6 grid grid-cols-3 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {COLLECTIONS.map((col) => (
                      <Link
                        key={col.slug}
                        to={`/collections/${col.slug}`}
                        className="group flex items-center gap-2.5 p-1.5 rounded-[14px] hover:bg-[#F5F2FF] transition-colors"
                      >
                        <img
                          src={col.image}
                          alt={col.name}
                          className="w-11 h-12 rounded-[10px] object-cover shrink-0 border border-[#E4E0F0]"
                        />
                        <div className="min-w-0">
                          <p className="font-display text-[13px] font-semibold text-[#171629] group-hover:text-[#4263FF] truncate">
                            {col.shortName}
                          </p>
                          <p className="text-[10px] text-[#5C5975] truncate">{col.itemCountLabel}</p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <Link
                    to="/#playground"
                    onClick={() => {
                      setMegaOpen(false);
                      if (location.pathname === '/') {
                        document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="col-span-3 rounded-[22px] bg-playground-mesh p-6 text-[#FFFFFF] flex flex-col justify-between group"
                  >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[9px] font-bold tracking-[0.16em] uppercase self-start">
                      Live 3D
                    </span>
                    <div>
                      <p className="font-display font-bold text-[22px] leading-tight">
                        Open the Interactive Playground
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#C5F85C] font-semibold uppercase tracking-[0.12em]">
                        Play Now <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[75] lg:hidden no-print">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#171629]/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 w-[86vw] max-w-sm bg-[#171629] text-[#FFFFFF] flex flex-col overflow-y-auto"
            >
              <div className="h-[68px] px-6 flex items-center justify-between border-b border-[#E9E2FF]/15">
                <span className="font-display font-bold text-[20px] tracking-[-0.02em]">
                  VOLT<span className="text-[#FF4FA3]">&amp;</span>CORE
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-[#FFFFFF]/10 flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 p-6 space-y-8">
                <div className="space-y-4">
                  {[
                    { to: '/shop', label: 'All Objects' },
                    { to: '/shop?filter=bestsellers', label: 'Best Sellers' },
                    { to: '/shop?filter=new', label: 'New Arrivals' },
                    { to: '/story', label: 'Our Story' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block font-display text-[26px] font-bold hover:text-[#C5F85C]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="pt-6 border-t border-[#E9E2FF]/15 space-y-3">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C5F85C]">
                    Collections
                  </p>
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      to={`/collections/${col.slug}`}
                      className="block text-[14px] text-[#E9E2FF]/85 py-1"
                    >
                      {col.name}
                    </Link>
                  ))}
                </div>
                <div className="pt-6 border-t border-[#E9E2FF]/15 space-y-3">
                  <Link
                    to="/wishlist"
                    className="flex justify-between text-[13px] font-semibold uppercase tracking-[0.12em] py-2"
                  >
                    <span>Wishlist</span>
                    <span className="text-[#FF4FA3]">{wishlist.length}</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="flex justify-between text-[13px] font-semibold uppercase tracking-[0.12em] py-2"
                  >
                    <span>Shopping Bag</span>
                    <span className="text-[#C5F85C]">{cartCount}</span>
                  </Link>
                  <Link
                    to="/admin"
                    className="mt-2 py-3 px-4 rounded-full bg-electric-gradient text-center text-[11px] font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
