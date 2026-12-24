import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';

const EASE = [0.22, 1, 0.36, 1] as const;

export const InteractiveCollectionGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = COLLECTIONS[activeIndex];

  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#DDD5C4]">
        <div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
            Curated Chapters
          </p>
          <h2 className="font-serif text-[38px] md:text-[50px] leading-[1.06] text-[#252522]">
            Featured Collections
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32] border-b border-[#252522]/40 pb-1 self-start md:self-auto"
        >
          View All Departments
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left: Numbered Interactive Chapter Rail */}
        <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
          {COLLECTIONS.map((col, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={col.slug}
                onMouseEnter={() => setActiveIndex(idx)}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="w-full py-6 md:py-7 text-left flex items-center justify-between gap-5 group relative"
                >
                  <div className="flex items-baseline gap-5 min-w-0">
                    <span
                      className={`font-serif text-[20px] w-7 shrink-0 transition-colors ${
                        isActive ? 'text-[#B49A68]' : 'text-[#858078]'
                      }`}
                    >
                      {['I', 'II', 'III', 'IV', 'V'][idx]}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`font-serif text-[28px] md:text-[34px] leading-none block transition-all duration-300 ${
                          isActive
                            ? 'text-[#252522] translate-x-1'
                            : 'text-[#858078] group-hover:text-[#252522]'
                        }`}
                      >
                        {col.name}
                      </span>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="text-[13px] text-[#656058] mt-2.5 font-light leading-relaxed max-w-md pl-1 overflow-hidden"
                        >
                          {col.description}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline text-[10px] tracking-[0.18em] uppercase text-[#858078]">
                      {col.itemCountLabel}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-all duration-300 ${
                        isActive
                          ? 'text-[#263C32] translate-x-0 opacity-100'
                          : 'text-[#858078] -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                      }`}
                      strokeWidth={1.4}
                    />
                  </div>

                  {isActive && (
                    <motion.span
                      layoutId="collection-active-rail"
                      transition={{ duration: 0.35, ease: EASE }}
                      className="absolute left-0 top-3 bottom-3 w-[2px] bg-[#263C32]"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Cinematic Cross-Fading Exhibition Frame */}
        <div className="lg:col-span-6">
          <Link
            to={`/collections/${active.slug}`}
            data-cursor="view"
            className="block relative aspect-[3/4] sm:aspect-[4/4.2] w-full overflow-hidden border border-[#C9BFAA] bg-[#EDE6D7] group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={active.slug}
                src={active.image}
                alt={active.name}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#1D2E26]/75 via-[#1D2E26]/10 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9 text-[#F8F5EF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-sm">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#D9C7A3]">
                  {active.eyebrow} · {active.itemCountLabel}
                </p>
                <p className="font-serif italic text-[21px] leading-snug mt-2 text-[#F8F5EF]">
                  {active.curatorialNote}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-5 py-3 bg-[#F8F5EF] text-[#252522] text-[10px] tracking-[0.18em] uppercase shrink-0 group-hover:bg-[#B49A68] group-hover:text-[#1D2E26] transition-colors">
                Enter
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
