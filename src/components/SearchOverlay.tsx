import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { formatCurrency } from '../utils/format';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const closeSearch = () => {
    setQuery('');
    setSearchOpen(false);
  };

  useEffect(() => {
    if (!isSearchOpen) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.collectionLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [products, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop';
    closeSearch();
    navigate(target);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[80] no-print" role="dialog" aria-modal="true" aria-label="Search store">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#252522]/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 bg-[#FFFFFF]/96 backdrop-blur-xl border-b border-[#E4E0F0] max-h-[88vh] overflow-y-auto shadow-[0_32px_80px_-28px_rgba(23,22,41,0.3)]"
          >
            <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-8 md:py-10">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68]">
                  Archive Search
                </span>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#656058] hover:text-[#252522]"
                >
                  Close
                  <X className="w-4 h-4" strokeWidth={1.4} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="relative flex items-center border-b border-[#252522]/40 pb-3 focus-within:border-[#263C32]">
                <Search className="w-5 h-5 text-[#656058] mr-4 shrink-0" strokeWidth={1.35} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search smartphones, laptops, Sony, Apple, gaming..."
                  className="w-full bg-transparent font-serif text-[26px] md:text-[34px] text-[#252522] placeholder:text-[#858078]/70 focus:outline-none"
                />
                {query && (
                  <button
                    type="submit"
                    className="ml-4 shrink-0 inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#263C32]"
                  >
                    View All
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                )}
              </form>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-3">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078] mb-3.5">
                    Curated Collections
                  </p>
                  <ul className="space-y-2.5">
                    {COLLECTIONS.map((col) => (
                      <li key={col.slug}>
                        <Link
                          to={`/collections/${col.slug}`}
                          onClick={closeSearch}
                          className="text-[13px] text-[#252522] hover:text-[#263C32] transition-colors flex items-center justify-between py-0.5"
                        >
                          <span>{col.name}</span>
                          <ArrowRight className="w-3 h-3 text-[#858078]" strokeWidth={1.4} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078]">
                      {query.trim() ? `Results (${results.length})` : 'Signature Pieces'}
                    </p>
                    <Link
                      to="/shop"
                      onClick={closeSearch}
                      className="text-[10px] tracking-[0.16em] uppercase text-[#252522] border-b border-[#252522]/30 pb-0.5 hover:text-[#263C32]"
                    >
                      Browse Full Archive
                    </Link>
                  </div>

                  {results.length === 0 ? (
                    <div className="py-10 text-center bg-[#F1EBDD] border border-[#DDD5C4]">
                      <p className="font-serif text-[22px] text-[#252522]">
                        No objects match &ldquo;{query}&rdquo;
                      </p>
                      <p className="text-[12px] text-[#656058] mt-1">
                        Try searching for Apple, Sony, Samsung, 4K OLED, or mechanical keyboard.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                      {results.slice(0, 4).map((product) => (
                        <Link
                          key={product.id}
                          to={`/product/${product.slug}`}
                          onClick={closeSearch}
                          className="group"
                        >
                          <div className="aspect-[3/4] bg-[#EDE6D7] overflow-hidden border border-[#DDD5C4]">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <p className="text-[9px] tracking-[0.16em] uppercase text-[#858078] mt-2.5 truncate">
                            {product.collectionLabel}
                          </p>
                          <p className="font-serif text-[17px] leading-snug text-[#252522] group-hover:text-[#263C32] mt-0.5">
                            {product.name}
                          </p>
                          <p className="text-[12px] text-[#656058] tabular-nums mt-0.5">
                            {formatCurrency(product.price)}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
