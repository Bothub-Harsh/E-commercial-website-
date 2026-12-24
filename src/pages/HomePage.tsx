import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, TESTIMONIALS, BRAND_MILESTONES } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { NewsletterSection } from '../components/NewsletterSection';

const EASE = [0.22, 1, 0.36, 1] as const;

const NEW_ARRIVAL_TABS = [
  { key: 'all', label: 'All New' },
  { key: 'tableware-ceramics', label: 'Ceramics' },
  { key: 'lighting-brass', label: 'Lighting' },
  { key: 'textiles-linen', label: 'Textiles' },
  { key: 'apothecary-objects', label: 'Apothecary' },
] as const;

export const HomePage: React.FC = () => {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [isFiltering, setIsFiltering] = useState(false);

  const bestSellers = useMemo(
    () => products.filter((p) => p.isBestSeller).slice(0, 4),
    [products],
  );

  const newArrivals = useMemo(() => {
    const base = products.filter((p) => p.isNewArrival);
    if (activeTab === 'all') return base.slice(0, 4);
    const filtered = base.filter((p) => p.collection === activeTab);
    return filtered.length > 0 ? filtered : products.filter((p) => p.collection === activeTab);
  }, [products, activeTab]);

  const handleTabChange = (key: string) => {
    if (key === activeTab) return;
    setIsFiltering(true);
    setActiveTab(key);
    window.setTimeout(() => setIsFiltering(false), 240);
  };

  const featuredCollections = COLLECTIONS.slice(0, 4);

  return (
    <div className="bg-[#F8F5EF]">
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative bg-[#1D2E26] text-[#F8F5EF] overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[76vh] lg:min-h-[82vh] items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between px-6 md:px-10 lg:px-12 py-14 md:py-20 lg:py-24 relative z-10 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="flex items-center gap-4"
            >
              <span className="w-10 h-[1px] bg-[#B49A68]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#D9C7A3]">
                Winter Collection · 2026
              </span>
            </motion.div>

            <div className="my-12 lg:my-0">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                className="font-serif text-[48px] sm:text-[58px] xl:text-[72px] leading-[1.03] tracking-[-0.015em] text-[#F8F5EF]"
              >
                Objects Shaped for <em className="italic font-light text-[#E9DFC9]">Quiet</em> Living
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
                className="mt-6 text-[14px] md:text-[15px] leading-[1.75] text-[#D7D2C6] font-light max-w-md"
              >
                Small-batch stoneware, unlacquered brass lighting, washed Belgian flax, and Tuscan saddle leather—crafted to gather patina across generations.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
                className="mt-10 flex flex-wrap items-center gap-6"
              >
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#F8F5EF] hover:bg-[#F1EBDD] text-[#252522] text-[11px] tracking-[0.2em] uppercase transition-colors"
                >
                  Explore the Archive
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/story"
                  className="text-[11px] tracking-[0.2em] uppercase text-[#E9DFC9] border-b border-[#B49A68]/70 pb-1 hover:text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors"
                >
                  Our Heritage
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="flex items-center justify-between pt-6 border-t border-[#F8F5EF]/15 text-[10px] tracking-[0.22em] uppercase text-[#BFC5BE]"
            >
              <span>Est. 1994 · Bloomsbury</span>
              <span className="tabular-nums">Edition No. 32</span>
            </motion.div>
          </div>

          {/* Right Monumental Photography Column */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
            className="lg:col-span-7 relative min-h-[380px] sm:min-h-[480px] lg:min-h-full order-1 lg:order-2 overflow-hidden"
          >
            <img
              src="/images/hero-main.jpg"
              alt="Sculptural fluted stoneware vase with olive branch, aged brass taper holder, and folded cream linen on travertine"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1D2E26]/45 via-transparent to-transparent hidden lg:block pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D2E26]/35 via-transparent to-transparent lg:hidden pointer-events-none" />

            {/* Subtle editorial caption plate */}
            <Link
              to="/product/alder-fluted-stoneware-vase"
              className="hidden sm:flex absolute bottom-6 right-6 bg-[#F8F5EF]/95 backdrop-blur-sm text-[#252522] border border-[#C9BFAA] px-5 py-3.5 items-center gap-4 hover:bg-[#FFFFFF] transition-colors group"
            >
              <div>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#B49A68]">
                  Featured Study
                </p>
                <p className="font-serif text-[18px] leading-snug">
                  Alder Fluted Stoneware Vase
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#252522] group-hover:translate-x-1 transition-transform" strokeWidth={1.35} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. QUIET ETHOS STRIP */}
      <section className="border-b border-[#DDD5C4] bg-[#F1EBDD]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-7 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x divide-[#C9BFAA]">
          <div className="md:pr-8 text-center md:text-left">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68]">Small-Batch Craft</p>
            <p className="text-[13px] text-[#252522] mt-1 font-light">
              Numbered seasonal runs produced directly with family-run ateliers.
            </p>
          </div>
          <div className="md:px-8 text-center">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68]">Archival Materials</p>
            <p className="text-[13px] text-[#252522] mt-1 font-light">
              Unlacquered brass, European flax, Shigaraki clay, and Tuscan hide.
            </p>
          </div>
          <div className="md:pl-8 text-center md:text-right">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68]">White-Glove Dispatch</p>
            <p className="text-[13px] text-[#252522] mt-1 font-light">
              Complimentary worldwide courier delivery above $350.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS — Asymmetrical Editorial Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14 pb-6 border-b border-[#DDD5C4]"
        >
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
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Tall Lead Collection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="md:col-span-6 lg:col-span-5"
          >
            <Link
              to={`/collections/${featuredCollections[0].slug}`}
              className="group block h-full flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE6D7] border border-[#DDD5C4]">
                <img
                  src={featuredCollections[0].image}
                  alt={featuredCollections[0].name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="absolute top-4 left-4 bg-[#F8F5EF]/95 px-3 py-1 text-[9px] tracking-[0.22em] uppercase text-[#252522] border border-[#C9BFAA]">
                  {featuredCollections[0].eyebrow}
                </span>
              </div>
              <div className="pt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-[28px] md:text-[32px] text-[#252522] group-hover:text-[#263C32] transition-colors">
                  {featuredCollections[0].name}
                </h3>
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#858078] shrink-0">
                  {featuredCollections[0].itemCountLabel}
                </span>
              </div>
              <p className="text-[13px] text-[#656058] mt-1.5 font-light leading-relaxed max-w-md">
                {featuredCollections[0].description}
              </p>
            </Link>
          </motion.div>

          {/* Right Asymmetrical Trio */}
          <div className="md:col-span-6 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 content-start">
            {featuredCollections.slice(1, 3).map((col, idx) => (
              <motion.div
                key={col.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.08 * (idx + 1), ease: EASE }}
              >
                <Link to={`/collections/${col.slug}`} className="group block">
                  <div className="relative aspect-[3/4] sm:aspect-[4/4.6] w-full overflow-hidden bg-[#EDE6D7] border border-[#DDD5C4]">
                    <img
                      src={col.image}
                      alt={col.name}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-[#F8F5EF]/95 px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase text-[#252522] border border-[#C9BFAA]">
                      {col.eyebrow}
                    </span>
                  </div>
                  <div className="pt-4 flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[23px] text-[#252522] group-hover:text-[#263C32] transition-colors">
                      {col.name}
                    </h3>
                    <span className="text-[10px] tracking-[0.16em] uppercase text-[#858078] shrink-0">
                      {col.shortName}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}

            {/* Wide Lower Collection Feature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="sm:col-span-2"
            >
              <Link
                to={`/collections/${featuredCollections[3].slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 bg-[#F1EBDD] border border-[#DDD5C4] overflow-hidden"
              >
                <div className="sm:col-span-7 aspect-[4/3] sm:aspect-auto sm:h-[260px] overflow-hidden bg-[#EDE6D7]">
                  <img
                    src={featuredCollections[3].image}
                    alt={featuredCollections[3].name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="sm:col-span-5 p-6 md:p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-[9px] tracking-[0.24em] uppercase text-[#B49A68]">
                      {featuredCollections[3].eyebrow}
                    </p>
                    <h3 className="font-serif text-[26px] leading-tight text-[#252522] group-hover:text-[#263C32] transition-colors mt-2">
                      {featuredCollections[3].name}
                    </h3>
                    <p className="text-[12px] text-[#656058] mt-2.5 leading-relaxed font-light">
                      {featuredCollections[3].description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#252522] group-hover:text-[#263C32]">
                    Explore Chapter
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" strokeWidth={1.4} />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. BEST-SELLING PRODUCTS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#DDD5C4]"
        >
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
              House Icons
            </p>
            <h2 className="font-serif text-[38px] md:text-[50px] leading-[1.06] text-[#252522]">
              Best-Selling Pieces
            </h2>
          </div>
          <Link
            to="/shop?filter=bestsellers"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32] border-b border-[#252522]/40 pb-1 self-start md:self-auto"
          >
            Shop Best Sellers
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
          {bestSellers.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: i * 0.06, ease: EASE }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. EDITORIAL PROMOTIONAL BANNER — Deep Forest Green */}
      <section className="bg-[#263C32] text-[#F8F5EF] overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[540px] overflow-hidden">
            <img
              src="/images/banner-craft.jpg"
              alt="Ceramicist shaping matte stoneware vessel in a sunlit workshop"
              className="w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-5 px-6 md:px-12 lg:px-14 py-16 md:py-20 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[1px] bg-[#B49A68]" />
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#D9C7A3]">
                Atelier Study
              </span>
            </div>
            <h2 className="font-serif text-[38px] md:text-[48px] leading-[1.08] text-[#F8F5EF]">
              Shaped Slowly, Fired Once for Decades of Use
            </h2>
            <p className="text-[14px] leading-[1.8] text-[#D7D4CB] font-light mt-6">
              Our Shigaraki stoneware and Kyoto porcelain collections leave the kiln in strictly measured batches. Every subtle iron fleck and soft rim curve testifies to unhurried human hands.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/collections/tableware-ceramics"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F8F5EF] hover:bg-[#F1EBDD] text-[#252522] text-[11px] tracking-[0.18em] uppercase transition-colors"
              >
                Shop Ceramics
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
              </Link>
              <Link
                to="/story"
                className="text-[11px] tracking-[0.18em] uppercase text-[#D9C7A3] border-b border-[#B49A68]/70 pb-1 hover:text-[#FFFFFF] transition-colors"
              >
                Visit the Kilns
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. NEW ARRIVALS — Interactive Tabs + Skeleton Polish */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#DDD5C4]">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
              Seasonal Release
            </p>
            <h2 className="font-serif text-[38px] md:text-[50px] leading-[1.06] text-[#252522]">
              New Arrivals
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter new arrivals by category"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {NEW_ARRIVAL_TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabChange(tab.key)}
                  className={`relative pb-2 text-[11px] tracking-[0.18em] uppercase transition-colors ${
                    active ? 'text-[#252522]' : 'text-[#858078] hover:text-[#252522]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="new-arrival-tab-line"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#263C32]"
                      transition={{ duration: 0.3, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
          {isFiltering
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : newArrivals.map((product) => (
                <motion.div
                  key={`${activeTab}-${product.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
        </div>
      </section>

      {/* 7. ASYMMETRICAL EDITORIAL DIPTYCH */}
      <section className="bg-[#F1EBDD] border-y border-[#DDD5C4] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="aspect-[3/2] overflow-hidden border border-[#DDD5C4] bg-[#EDE6D7]">
              <img
                src="/images/editorial-living.jpg"
                alt="Sunlit living room styled with linen sofa, forest green herringbone blanket, and brass lamp"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <p className="font-serif text-[25px] text-[#252522]">
                The Reading Room Edit
              </p>
              <Link
                to="/collections/textiles-linen"
                className="text-[10px] tracking-[0.2em] uppercase text-[#656058] hover:text-[#263C32] border-b border-[#858078]/50 pb-0.5 self-start"
              >
                Shop Textiles &amp; Lighting
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
            className="lg:col-span-5 lg:pl-4"
          >
            <div className="aspect-[3/2] overflow-hidden border border-[#DDD5C4] bg-[#EDE6D7] mb-7">
              <img
                src="/images/banner-story.jpg"
                alt="Travertine table still life with linen books, ceramic bowl, brass candle snuffer, and apothecary glass"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#B49A68]">
              Apothecary &amp; Desk
            </p>
            <h3 className="font-serif text-[32px] leading-[1.12] text-[#252522] mt-2">
              Rituals of Evening Stillness
            </h3>
            <p className="text-[13px] text-[#656058] mt-3 leading-[1.75] font-light">
              Unhurried scents of dry cedar, vetiver root, and juniper housed in reusable forest-glazed ceramic vessels—designed to accompany late reading hours.
            </p>
            <Link
              to="/collections/apothecary-objects"
              className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32] border-b border-[#252522]/40 pb-1"
            >
              Discover Apothecary
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 8. BRAND STORY & TIMELINE */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
              The House
            </p>
            <h2 className="font-serif text-[40px] md:text-[52px] leading-[1.06] text-[#252522]">
              Enduring Objects Over Passing Seasons
            </h2>
            <blockquote className="mt-7 pl-5 border-l border-[#B49A68] font-serif italic text-[22px] md:text-[24px] leading-[1.4] text-[#3B3A35]">
              &ldquo;A truly well-made object asks very little of the room, yet settles everything around it.&rdquo;
            </blockquote>
            <p className="mt-3 text-[11px] tracking-[0.16em] uppercase text-[#858078]">
              — Arthur Harrow &amp; Evelyn Vale, Founders
            </p>
            <Link
              to="/story"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 border border-[#252522] text-[#252522] hover:bg-[#252522] hover:text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
            >
              Read Our Story
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </Link>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
            {BRAND_MILESTONES.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
                className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-3 font-serif text-[34px] text-[#263C32] tabular-nums leading-none">
                  {m.year}
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-serif text-[25px] text-[#252522]">{m.title}</h3>
                  <p className="text-[13px] text-[#656058] mt-2 leading-[1.75] font-light">
                    {m.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CUSTOMER TESTIMONIALS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-28">
        <div className="border-t border-[#DDD5C4] pt-16 md:pt-20">
          <div className="text-center max-w-lg mx-auto mb-14">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
              Client Reflections
            </p>
            <h2 className="font-serif text-[36px] md:text-[46px] leading-[1.1] text-[#252522]">
              In Homes Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 md:divide-x divide-[#DDD5C4]">
            {TESTIMONIALS.map((t, i) => (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
                className="md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 text-[#B49A68]"
                        fill="#B49A68"
                        strokeWidth={1}
                      />
                    ))}
                  </div>
                  <blockquote className="font-serif italic text-[22px] leading-[1.48] text-[#252522]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-7 pt-5 border-t border-[#DDD5C4]/80">
                  <p className="text-[12px] tracking-[0.14em] uppercase text-[#252522]">
                    {t.author} <span className="text-[#858078] font-light">· {t.location}</span>
                  </p>
                  <p className="text-[11px] text-[#656058] mt-1 font-light">{t.piece}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER SUBSCRIPTION */}
      <NewsletterSection />
    </div>
  );
};
