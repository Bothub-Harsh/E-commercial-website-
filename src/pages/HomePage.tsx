import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, Sparkles, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, TESTIMONIALS, BRAND_MILESTONES } from '../data/collections';
import { ProductTiltCard } from '../components/playground/ProductTiltCard';
import { InteractiveHero } from '../components/playground/InteractiveHero';
import { FloatingProduct } from '../components/playground/FloatingProduct';
import { DraggablePlayground } from '../components/playground/DraggablePlayground';
import { ProductShowcase } from '../components/playground/ProductShowcase';
import { ScrollReveal } from '../components/playground/ScrollReveal';
import { AnimatedBackground } from '../components/playground/AnimatedBackground';
import { MagneticButton } from '../components/playground/MagneticButton';
import { SkeletonCard } from '../components/SkeletonCard';

const Sculpture3DCanvas = lazy(() =>
  import('../components/playground/Sculpture3DCanvas').then((m) => ({
    default: m.Sculpture3DCanvas,
  })),
);
import { NewsletterSection } from '../components/NewsletterSection';

const EASE = [0.22, 1, 0.36, 1] as const;

const NEW_ARRIVAL_TABS = [
  { key: 'all', label: 'All Drops' },
  { key: 'tableware-ceramics', label: 'Ceramics' },
  { key: 'lighting-brass', label: 'Lighting' },
  { key: 'textiles-linen', label: 'Textiles' },
  { key: 'apothecary-objects', label: 'Apothecary' },
] as const;

export const HomePage: React.FC = () => {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState('all');
  const [isFiltering, setIsFiltering] = useState(false);
  const floatingZoneRef = useRef<HTMLDivElement>(null);
  const [floatingMoved, setFloatingMoved] = useState(false);
  const [floatingReset, setFloatingReset] = useState(0);

  const editorialRef = useRef<HTMLElement>(null);
  const { scrollYProgress: editorialScroll } = useScroll({
    target: editorialRef,
    offset: ['start end', 'end start'],
  });
  const editorialImgY = useTransform(editorialScroll, [0, 1], ['-8%', '8%']);
  const editorialTextX = useTransform(editorialScroll, [0, 1], [-14, 14]);

  const bestSellers = useMemo(
    () => products.filter((p) => p.isBestSeller).slice(0, 4),
    [products],
  );

  const floatingPicks = useMemo(
    () => products.slice(2, 6),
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
    window.setTimeout(() => setIsFiltering(false), 200);
  };

  return (
    <div className="bg-[#FFFFFF] overflow-x-clip">
      {/* 3. IMMERSIVE ANIMATED 3D HERO */}
      <InteractiveHero />

      {/* 4. FLOATING PRODUCT SHOWCASE */}
      <section className="relative bg-[#FFFFFF] py-20 md:py-24 overflow-hidden">
        <AnimatedBackground variant="light" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
                In Zero Gravity
              </span>
              <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
                Floating <span className="font-accent italic font-normal text-[#8B5CF6] text-[1.08em]">Selections</span>
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="text-[14px] text-[#5C5975] max-w-sm leading-relaxed md:text-right">
                Hold and drag any floating product freely within this zone — or tap once to open its detail page.
              </p>
              {floatingMoved && (
                <button
                  type="button"
                  onClick={() => {
                    setFloatingReset((s) => s + 1);
                    setFloatingMoved(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#171629] text-[#C5F85C] text-[10px] font-bold tracking-[0.14em] uppercase hover:bg-[#4263FF] hover:text-[#FFFFFF] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={2.2} />
                  Reset Positions
                </button>
              )}
            </div>
          </ScrollReveal>

          <div
            ref={floatingZoneRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 items-center py-8 px-4 sm:px-6 rounded-[30px] border border-dashed border-[#8B5CF6]/35 bg-[#F5F2FF]/45 relative overflow-hidden"
          >
            {floatingPicks.map((p, idx) => (
              <div
                key={p.id}
                className={idx % 2 === 1 ? 'lg:mt-10' : ''}
              >
                <FloatingProduct
                  product={p}
                  amplitude={idx % 2 === 0 ? 9 : 13}
                  duration={5.6 + idx * 0.8}
                  delay={idx * 0.35}
                  baseRotate={idx % 2 === 0 ? -2.2 : 2.2}
                  badgeColor={idx % 3 === 0 ? 'lime' : idx % 3 === 1 ? 'pink' : 'blue'}
                  dragConstraints={floatingZoneRef}
                  onDragMoved={() => setFloatingMoved(true)}
                  resetSignal={floatingReset}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED COLLECTIONS — Asymmetrical Vibrant Bento Gallery */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF4FA3]/15 text-[#FF4FA3] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              Curated Worlds
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.12em] uppercase text-[#4263FF] hover:text-[#FF4FA3] transition-colors"
          >
            All Departments <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {/* Primary tall electric card */}
          <ScrollReveal variant="liquid" className="md:col-span-5">
            <Link
              to={`/collections/${COLLECTIONS[0].slug}`}
              data-cursor="explore"
              className="group relative block h-full min-h-[420px] rounded-[28px] overflow-hidden bg-[#171629]"
            >
              <img
                src={COLLECTIONS[0].image}
                alt={COLLECTIONS[0].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171629]/88 via-[#171629]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-[#FFFFFF]">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.14em] uppercase">
                  {COLLECTIONS[0].eyebrow}
                </span>
                <h3 className="font-display font-bold text-[32px] leading-tight mt-3">
                  {COLLECTIONS[0].name}
                </h3>
                <p className="text-[13px] text-[#E9E2FF]/85 mt-1.5 max-w-sm">
                  {COLLECTIONS[0].description}
                </p>
              </div>
            </Link>
          </ScrollReveal>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {COLLECTIONS.slice(1, 3).map((col, idx) => (
              <ScrollReveal key={col.slug} variant="scale" delay={idx * 0.08}>
                <Link
                  to={`/collections/${col.slug}`}
                  data-cursor="explore"
                  className="group relative block aspect-[4/4.3] rounded-[26px] overflow-hidden bg-[#171629]"
                >
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        idx === 0
                          ? 'linear-gradient(180deg, transparent 35%, rgba(66,99,255,0.88) 100%)'
                          : 'linear-gradient(180deg, transparent 35%, rgba(139,92,246,0.9) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#FFFFFF]">
                    <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#C5F85C]">
                      {col.itemCountLabel}
                    </p>
                    <h3 className="font-display font-bold text-[24px] leading-tight mt-1">
                      {col.name}
                    </h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}

            {/* Wide lavender & hot-pink feature */}
            <ScrollReveal variant="up" delay={0.14} className="sm:col-span-2">
              <Link
                to={`/collections/${COLLECTIONS[3].slug}`}
                data-cursor="explore"
                className="group grid grid-cols-1 sm:grid-cols-12 rounded-[26px] overflow-hidden bg-[#E9E2FF] border border-[#E4E0F0] hover:border-[#FF4FA3] transition-colors"
              >
                <div className="sm:col-span-7 aspect-[16/10] sm:aspect-auto sm:h-[230px] overflow-hidden">
                  <img
                    src={COLLECTIONS[3].image}
                    alt={COLLECTIONS[3].name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="sm:col-span-5 p-6 md:p-7 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#FF4FA3] text-[#FFFFFF] text-[9px] font-bold tracking-[0.16em] uppercase">
                      {COLLECTIONS[3].eyebrow}
                    </span>
                    <h3 className="font-display font-bold text-[26px] leading-tight text-[#171629] mt-3">
                      {COLLECTIONS[3].name}
                    </h3>
                    <p className="text-[12px] text-[#5C5975] mt-2 leading-relaxed">
                      {COLLECTIONS[3].description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#4263FF]">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE PRODUCT PLAYGROUND (Draggable Objects + Stickers) */}
      <DraggablePlayground />

      {/* 7. BEST-SELLING PRODUCTS (Interactive Tilt Cards) */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              Most Collected
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              Best-Selling Objects
            </h2>
          </div>
          <Link
            to="/shop?filter=bestsellers"
            className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.12em] uppercase text-[#171629] hover:text-[#4263FF]"
          >
            Shop Best Sellers <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {bestSellers.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.06}>
              <ProductTiltCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 7b. INTERACTIVE MULTI-VIEW PRODUCT SHOWCASE */}
      <ProductShowcase />

      {/* 8. SCROLL-DRIVEN EDITORIAL SECTION */}
      <section ref={editorialRef} className="relative bg-playground-mesh text-[#FFFFFF] py-20 md:py-28 overflow-hidden">
        <AnimatedBackground variant="midnight" interactiveGlow={false} />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[16/11] rounded-[30px] overflow-hidden border border-[#E9E2FF]/20">
              <motion.img
                style={{ y: editorialImgY, scale: 1.16 }}
                src="/images/banner-craft.jpg"
                alt="Artisan ceramicist shaping matte stoneware"
                className="w-full h-full object-cover will-change-transform"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-12 -right-8 w-44 h-44 pointer-events-none">
              <Suspense fallback={null}>
                <Sculpture3DCanvas variant="studio" interactive={false} />
              </Suspense>
            </div>
          </div>

          <motion.div style={{ x: editorialTextX }} className="lg:col-span-6 space-y-6 will-change-transform">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF4FA3] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase">
              <Sparkles className="w-3 h-3" />
              Craft Meets Motion
            </span>
            <h2 className="font-display font-bold text-[42px] md:text-[58px] leading-[0.98] tracking-[-0.03em]">
              Made by Hand. <br />
              <span className="font-accent italic font-normal text-[#C5F85C] text-[1.12em]">
                Experienced
              </span>{' '}
              in 3D.
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#E9E2FF]/82 leading-[1.78] max-w-lg font-light">
              Every vessel, luminaire, and wool weave begins inside family-run workshops across Shigaraki, Birmingham, Kortrijk, and Tuscany—presented here through playful motion and interactive clarity.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <MagneticButton>
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#C5F85C] hover:bg-[#FFFFFF] text-[#171629] text-[12px] font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  Read Our Story <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 9. NEW ARRIVALS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#8B5CF6]/15 text-[#8B5CF6] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              Fresh Releases
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              New Arrivals
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter new arrivals"
            className="inline-flex flex-wrap gap-1.5 bg-[#F5F2FF] p-1.5 rounded-full border border-[#E4E0F0]"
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
                  className={`relative px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    active ? 'text-[#FFFFFF]' : 'text-[#5C5975] hover:text-[#171629]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="new-arrival-pill"
                      transition={{ duration: 0.3, ease: EASE }}
                      className="absolute inset-0 rounded-full bg-[#171629]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {isFiltering
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : newArrivals.map((product) => (
                <motion.div
                  key={`${activeTab}-${product.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <ProductTiltCard product={product} />
                </motion.div>
              ))}
        </div>
      </section>

      {/* 10. CREATIVE PROMOTIONAL BANNERS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ScrollReveal variant="left" className="lg:col-span-7">
            <div className="rounded-[28px] bg-electric-gradient p-8 md:p-12 text-[#FFFFFF] grid grid-cols-1 sm:grid-cols-12 gap-6 items-center h-full">
              <div className="sm:col-span-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFFFFF]/20 text-[10px] font-bold tracking-[0.16em] uppercase">
                  Direct Reservation
                </span>
                <h3 className="font-display font-bold text-[32px] md:text-[40px] leading-[1.04]">
                  Zero Payment Gateways. Instant Confirmation.
                </h3>
                <p className="text-[13px] text-[#FFFFFF]/88 leading-relaxed">
                  Reserve any object with just your delivery address. Use courtesy code{' '}
                  <strong className="text-[#C5F85C]">WELCOME10</strong> inside your bag.
                </p>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFFFFF] text-[#171629] hover:bg-[#C5F85C] text-[11px] font-bold tracking-[0.14em] uppercase transition-colors mt-2"
                >
                  Explore Drop <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="sm:col-span-5 aspect-[4/4.4] rounded-[20px] overflow-hidden border-2 border-[#FFFFFF]/30">
                <img src="/images/editorial-living.jpg" alt="Styled modern interior" className="w-full h-full object-cover" />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right" className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#C5F85C] p-8 md:p-12 text-[#171629] flex flex-col justify-between h-full">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#171629] text-[#C5F85C] text-[10px] font-bold tracking-[0.16em] uppercase">
                  Complimentary Courier
                </span>
                <h3 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.02] mt-5">
                  Free White-Glove Shipping Over $350.
                </h3>
                <p className="text-[14px] text-[#171629]/80 mt-4 leading-relaxed">
                  Plastic-free archival packaging wrapped in cotton twill dust bags worldwide.
                </p>
              </div>
              <div className="mt-8 aspect-[16/9] rounded-[18px] overflow-hidden border border-[#171629]/15">
                <img src="/images/banner-story.jpg" alt="Still life tabletop" className="w-full h-full object-cover" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 11. BRAND STORY TIMELINE */}
      <section className="bg-[#F5F2FF] border-y border-[#E4E0F0] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#171629] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase">
              Our Timeline
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[50px] leading-[1.02] text-[#171629]">
              Three Decades of <span className="text-electric-gradient">Independent Craft</span>
            </h2>
            <p className="text-[14px] text-[#5C5975] leading-[1.8]">
              From a quiet Bloomsbury storefront in 1994 to an interactive global digital playground in 2026.
            </p>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {BRAND_MILESTONES.map((m, idx) => (
              <ScrollReveal key={m.year} delay={idx * 0.08}>
                <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E4E0F0] p-6 md:p-7 flex flex-col sm:flex-row gap-5 items-baseline hover:border-[#4263FF] transition-colors">
                  <span
                    className={`font-display font-bold text-[34px] tabular-nums leading-none shrink-0 ${
                      idx === 0 ? 'text-[#4263FF]' : idx === 1 ? 'text-[#8B5CF6]' : 'text-[#FF4FA3]'
                    }`}
                  >
                    {m.year}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[22px] text-[#171629]">{m.title}</h3>
                    <p className="text-[13px] text-[#5C5975] mt-1.5 leading-relaxed">{m.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <ScrollReveal className="text-center max-w-xl mx-auto mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF4FA3]/15 text-[#FF4FA3] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
            Community Voices
          </span>
          <h2 className="font-display font-bold text-[36px] md:text-[50px] leading-[1.04] text-[#171629]">
            Loved Around the World
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.08}>
              <figure
                className={`rounded-[24px] p-7 h-full flex flex-col justify-between border ${
                  i === 1
                    ? 'bg-[#171629] text-[#FFFFFF] border-[#322F54]'
                    : 'bg-[#F5F2FF] text-[#171629] border-[#E4E0F0]'
                }`}
              >
                <div>
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-4 h-4 ${i === 1 ? 'text-[#C5F85C]' : 'text-[#FF4FA3]'}`}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                  <blockquote className="text-[16px] leading-[1.65] font-medium">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption
                  className={`mt-7 pt-4 border-t ${
                    i === 1 ? 'border-[#E9E2FF]/15' : 'border-[#E4E0F0]'
                  }`}
                >
                  <p className="font-display font-bold text-[14px]">
                    {t.author}{' '}
                    <span className={i === 1 ? 'text-[#C5F85C]' : 'text-[#4263FF]'}>
                      · {t.location}
                    </span>
                  </p>
                  <p className={`text-[12px] mt-0.5 ${i === 1 ? 'text-[#E9E2FF]/65' : 'text-[#5C5975]'}`}>
                    {t.piece}
                  </p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 13. NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
};
