import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowRight, LayoutDashboard } from 'lucide-react';
import { AnnouncementBar } from './AnnouncementBar';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';

export const Header: React.FC = () => {
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [openMenusForPath, setOpenMenusForPath] = useState<{ path: string; mega: boolean; mobile: boolean }>({
    path: '',
    mega: false,
    mobile: false,
  });
  const location = useLocation();
  const isHome = location.pathname === '/';
  const megaOpen = openMenusForPath.path === location.pathname && openMenusForPath.mega;
  const mobileOpen = openMenusForPath.path === location.pathname && openMenusForPath.mobile;
  const setMegaOpen = (val: boolean | ((o: boolean) => boolean)) =>
    setOpenMenusForPath((prev) => {
      const current = prev.path === location.pathname ? prev.mega : false;
      return { path: location.pathname, mega: typeof val === 'function' ? val(current) : val, mobile: false };
    });
  const setMobileOpen = (val: boolean) =>
    setOpenMenusForPath({ path: location.pathname, mega: false, mobile: val });
  const [bagPulse, setBagPulse] = useState(false);
  const prevCartCount = useRef(cartCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navTransparent = isHome && !scrolled && !megaOpen;

  return (
    <>
      <div className="sticky top-0 z-50 w-full no-print">
        <AnnouncementBar />
        <header
          onMouseLeave={() => setMegaOpen(false)}
          className={`relative w-full transition-all duration-500 border-b ${
            navTransparent
              ? 'bg-[#F8F5EF]/95 backdrop-blur-md border-[#DDD5C4]/80 text-[#252522]'
              : 'bg-[#F8F5EF]/98 backdrop-blur-md border-[#DDD5C4] text-[#252522]'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-12 h-[72px] md:h-[78px] flex items-center justify-between gap-4">
            {/* Left: Mobile Menu / Desktop Navigation */}
            <div className="flex items-center gap-6 lg:gap-8 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-1.5 -ml-1.5 text-[#252522] hover:text-[#263C32] transition-colors"
              >
                <Menu className="w-5 h-5" strokeWidth={1.35} />
              </button>

              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-8">
                <div
                  className="relative py-2"
                  onMouseEnter={() => setMegaOpen(true)}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((o) => !o)}
                    aria-expanded={megaOpen}
                    className="flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#252522] hover:text-[#263C32] transition-colors"
                  >
                    Shop
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-300 ${megaOpen ? 'rotate-180' : ''}`}
                      strokeWidth={1.5}
                    />
                  </button>
                </div>

                <Link
                  to="/shop?filter=new"
                  className="text-[11px] tracking-[0.16em] uppercase text-[#252522] hover:text-[#263C32] transition-colors whitespace-nowrap"
                >
                  New Arrivals
                </Link>

                <Link
                  to="/shop?filter=bestsellers"
                  className="text-[11px] tracking-[0.16em] uppercase text-[#252522] hover:text-[#263C32] transition-colors whitespace-nowrap"
                >
                  Best Sellers
                </Link>

                <Link
                  to="/#exploration-studio"
                  onClick={() => {
                    if (location.pathname === '/') {
                      document.getElementById('exploration-studio')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-[11px] tracking-[0.16em] uppercase text-[#252522] hover:text-[#263C32] transition-colors whitespace-nowrap"
                >
                  Studio
                </Link>

                <Link
                  to="/story"
                  className="text-[11px] tracking-[0.16em] uppercase text-[#252522] hover:text-[#263C32] transition-colors whitespace-nowrap"
                >
                  Maison
                </Link>
              </nav>
            </div>

            {/* Center: Brand Wordmark */}
            <Link
              to="/"
              className="flex flex-col items-center shrink-0 group text-center"
              aria-label="Harrow & Vale Home"
            >
              <span className="font-serif text-[23px] sm:text-[26px] md:text-[29px] tracking-[0.22em] leading-none text-[#252522] group-hover:text-[#263C32] transition-colors">
                HARROW <span className="text-[#B49A68] font-light">&amp;</span> VALE
              </span>
              <span className="text-[8px] md:text-[9px] tracking-[0.34em] uppercase text-[#656058] mt-1.5 hidden sm:block">
                London · Kyoto · Milan
              </span>
            </Link>

            {/* Right: Actions */}
            <div className="flex items-center justify-end gap-3 sm:gap-5 flex-1 min-w-0">
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden md:flex items-center gap-1.5 text-[10px] tracking-[0.15em] uppercase text-[#656058] hover:text-[#263C32] border border-[#DDD5C4] hover:border-[#263C32] px-2.5 py-1.5 transition-colors whitespace-nowrap"
              >
                <LayoutDashboard className="w-3.5 h-3.5" strokeWidth={1.35} />
                <span className="hidden xl:inline">Atelier Admin</span>
                <span className="xl:hidden">Admin</span>
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalog"
                className="p-1.5 text-[#252522] hover:text-[#263C32] transition-colors"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.35} />
              </button>

              <Link
                to="/wishlist"
                aria-label={`Wishlist (${wishlist.length} saved)`}
                className="relative p-1.5 text-[#252522] hover:text-[#263C32] transition-colors"
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.35} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 bg-[#B49A68] text-[#252522] text-[9px] font-medium flex items-center justify-center rounded-full tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={`Open shopping bag (${cartCount} items)`}
                className="relative flex items-center gap-2 p-1.5 text-[#252522] hover:text-[#263C32] transition-colors"
              >
                <motion.span
                  animate={bagPulse ? { scale: [1, 1.22, 0.94, 1] } : { scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="relative inline-flex"
                >
                  <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.35} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 bg-[#263C32] text-[#F8F5EF] text-[9px] font-medium flex items-center justify-center rounded-full tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </motion.span>
                <span className="hidden sm:inline text-[11px] tracking-[0.14em] uppercase">
                  Bag
                </span>
              </button>
            </div>
          </div>

          {/* Desktop Mega Menu Dropdown */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block absolute inset-x-0 top-full bg-[#F8F5EF] border-b border-[#DDD5C4] z-40"
              >
                <div className="max-w-[1440px] mx-auto px-12 py-10 grid grid-cols-12 gap-10">
                  <div className="col-span-3 pr-6 border-r border-[#DDD5C4]">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A68] mb-3">
                      Explore
                    </p>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          to="/shop"
                          className="font-serif text-[21px] text-[#252522] hover:text-[#263C32] flex items-center justify-between group"
                        >
                          All Objects
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.4} />
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/shop?filter=bestsellers"
                          className="font-serif text-[21px] text-[#252522] hover:text-[#263C32] flex items-center justify-between group"
                        >
                          Best Sellers
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.4} />
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/shop?filter=new"
                          className="font-serif text-[21px] text-[#252522] hover:text-[#263C32] flex items-center justify-between group"
                        >
                          New Arrivals
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.4} />
                        </Link>
                      </li>
                    </ul>
                    <div className="mt-8 pt-6 border-t border-[#DDD5C4]/80">
                      <p className="text-[11px] text-[#656058] leading-relaxed font-light">
                        Crafted in limited runs across Shigaraki, Kortrijk, Hawick, and Tuscany.
                      </p>
                    </div>
                  </div>

                  <div className="col-span-6 grid grid-cols-2 gap-x-8 gap-y-5">
                    {COLLECTIONS.map((col) => (
                      <Link
                        key={col.slug}
                        to={`/collections/${col.slug}`}
                        className="group flex items-start gap-4 p-1"
                      >
                        <div className="w-16 h-20 bg-[#EDE6D7] overflow-hidden shrink-0 border border-[#DDD5C4]">
                          <img
                            src={col.image}
                            alt={col.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div>
                          <p className="text-[9px] tracking-[0.18em] uppercase text-[#858078]">
                            {col.eyebrow}
                          </p>
                          <p className="font-serif text-[19px] leading-snug text-[#252522] group-hover:text-[#263C32] transition-colors mt-0.5">
                            {col.name}
                          </p>
                          <p className="text-[11px] text-[#656058] mt-1">
                            {col.itemCountLabel}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="col-span-3 pl-4">
                    <Link
                      to="/story"
                      className="block group relative overflow-hidden aspect-[4/3] bg-[#263C32]"
                    >
                      <img
                        src="/images/banner-craft.jpg"
                        alt="The Artisan Workshop"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-[#B49A68] mt-3">
                      Winter Journal
                    </p>
                    <p className="font-serif text-[19px] text-[#252522] mt-1">
                      Inside the Shigaraki Kilns
                    </p>
                    <Link
                      to="/story"
                      className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#252522] border-b border-[#252522]/40 pb-0.5 mt-2 hover:text-[#263C32] hover:border-[#263C32]"
                    >
                      Read Our Story
                      <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[75] lg:hidden no-print">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#252522]/50 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 w-[86vw] max-w-sm bg-[#F8F5EF] border-r border-[#DDD5C4] flex flex-col overflow-y-auto"
            >
              <div className="h-[68px] px-6 flex items-center justify-between border-b border-[#DDD5C4]">
                <span className="font-serif text-[20px] tracking-[0.2em] text-[#252522]">
                  HARROW <span className="text-[#B49A68]">&amp;</span> VALE
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 text-[#252522]"
                >
                  <X className="w-5 h-5" strokeWidth={1.35} />
                </button>
              </div>

              <div className="flex-1 px-6 py-8 space-y-8">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A68] mb-4">
                    Catalogue
                  </p>
                  <ul className="space-y-4">
                    <li>
                      <Link to="/shop" className="font-serif text-[24px] text-[#252522] block">
                        All Objects
                      </Link>
                    </li>
                    <li>
                      <Link to="/shop?filter=bestsellers" className="font-serif text-[24px] text-[#252522] block">
                        Best Sellers
                      </Link>
                    </li>
                    <li>
                      <Link to="/shop?filter=new" className="font-serif text-[24px] text-[#252522] block">
                        New Arrivals
                      </Link>
                    </li>
                    <li>
                      <Link to="/story" className="font-serif text-[24px] text-[#252522] block">
                        Our Story
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#DDD5C4]">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078] mb-4">
                    Collections
                  </p>
                  <ul className="space-y-3.5">
                    {COLLECTIONS.map((col) => (
                      <li key={col.slug}>
                        <Link
                          to={`/collections/${col.slug}`}
                          className="flex items-center justify-between text-[13px] tracking-[0.04em] text-[#252522]"
                        >
                          <span>{col.name}</span>
                          <span className="text-[10px] uppercase tracking-[0.12em] text-[#858078]">
                            {col.itemCountLabel}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#DDD5C4] space-y-3">
                  <Link
                    to="/wishlist"
                    className="flex items-center justify-between py-2 text-[12px] tracking-[0.14em] uppercase text-[#252522]"
                  >
                    <span>Saved Wishlist</span>
                    <span className="tabular-nums text-[#656058]">{wishlist.length}</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="flex items-center justify-between py-2 text-[12px] tracking-[0.14em] uppercase text-[#252522]"
                  >
                    <span>Shopping Bag</span>
                    <span className="tabular-nums text-[#656058]">{cartCount}</span>
                  </Link>
                  <Link
                    to="/admin"
                    className="flex items-center gap-2 py-2.5 px-3 mt-2 bg-[#263C32] text-[#F8F5EF] text-[11px] tracking-[0.15em] uppercase justify-center"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" strokeWidth={1.4} />
                    Atelier Admin Dashboard
                  </Link>
                </div>
              </div>

              <div className="px-6 py-5 bg-[#F1EBDD] border-t border-[#DDD5C4]">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#656058]">
                  London · Kyoto · Milan
                </p>
                <p className="text-[12px] text-[#656058] mt-1 font-light">
                  concierge@harrowandvale.com
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
