import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { TESTIMONIALS, BRAND_MILESTONES } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { InteractiveHero } from '../components/showroom/InteractiveHero';
import { InteractiveCollectionGallery } from '../components/showroom/InteractiveCollectionGallery';
import { DraggableShowroomStage } from '../components/showroom/DraggableShowroomStage';
import { ProductExplorationStudio } from '../components/showroom/ProductExplorationStudio';
import { ImageComparisonSlider } from '../components/showroom/ImageComparisonSlider';
import { MagneticButton } from '../components/showroom/MagneticButton';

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

  // Scroll storytelling parallax for the Forest Green Atelier Banner
  const craftBannerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: craftProgress } = useScroll({
    target: craftBannerRef,
    offset: ['start end', 'end start'],
  });
  const craftImgY = useTransform(craftProgress, [0, 1], ['-6%', '6%']);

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
    window.setTimeout(() => setIsFiltering(false), 220);
  };

  return (
    <div className="bg-[#F8F5EF]">
      {/* 1. CINEMATIC INTERACTIVE HERO */}
      <InteractiveHero />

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

      {/* 3. INTERACTIVE COLLECTION EXHIBITION */}
      <InteractiveCollectionGallery />

      {/* 4. BEST-SELLING OBJECTS (3D Tilt Cards) */}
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

      {/* 5. DRAGGABLE OBJECT COMPOSER — "THE CURATED TABLE" */}
      <DraggableShowroomStage />

      {/* 6. INTERACTIVE PRODUCT EXPLORATION STUDIO */}
      <ProductExplorationStudio />

      {/* 7. NEW ARRIVALS — Interactive Tabs + Skeleton Polish */}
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

      {/* 8. SCROLL-LINKED EDITORIAL CAMPAIGN BANNER */}
      <section ref={craftBannerRef} className="bg-[#263C32] text-[#F8F5EF] overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[540px] overflow-hidden">
            <motion.img
              style={{ y: craftImgY, scale: 1.12 }}
              src="/images/banner-craft.jpg"
              alt="Ceramicist shaping matte stoneware vessel in a sunlit workshop"
              className="w-full h-full object-cover will-change-transform"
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
              <MagneticButton>
                <Link
                  to="/collections/tableware-ceramics"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F8F5EF] hover:bg-[#F1EBDD] text-[#252522] text-[11px] tracking-[0.18em] uppercase transition-colors"
                >
                  Shop Ceramics
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
                </Link>
              </MagneticButton>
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

      {/* 9. INTERACTIVE STUDIO vs. LIVING SPACE COMPARISON SLIDER */}
      <ImageComparisonSlider />

      {/* 10. BRAND STORY & TIMELINE */}
      <section className="bg-[#F1EBDD] border-y border-[#DDD5C4] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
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
            <MagneticButton className="mt-8">
              <Link
                to="/story"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#252522] text-[#252522] hover:bg-[#252522] hover:text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
              >
                Read Our Story
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
              </Link>
            </MagneticButton>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-[#C9BFAA] border-y border-[#C9BFAA]">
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

      {/* 11. CUSTOMER TESTIMONIALS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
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
      </section>

      {/* 12. NEWSLETTER SUBSCRIPTION */}
      <NewsletterSection />
    </div>
  );
};
