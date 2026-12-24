import React, { Suspense, lazy, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star, Sparkles, RotateCcw, Zap, Flame, ShieldCheck } from 'lucide-react';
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
import { NewsletterSection } from '../components/NewsletterSection';

const Sculpture3DCanvas = lazy(() =>
  import('../components/playground/Sculpture3DCanvas').then((m) => ({
    default: m.Sculpture3DCanvas,
  })),
);

const EASE = [0.22, 1, 0.36, 1] as const;

const TRENDING_TABS = [
  { key: 'all', label: 'All Trending' },
  { key: 'headphones-earbuds', label: 'Audio' },
  { key: 'gaming-accessories', label: 'Gaming' },
  { key: 'smart-home', label: 'Smart Home' },
  { key: 'monitors', label: 'Monitors' },
  { key: 'keyboards-mice', label: 'Keyboards' },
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

  const floatingPicks = useMemo(
    () => [
      products.find((p) => p.id === 'e-s25-ultra'),
      products.find((p) => p.id === 'e-dell-xps14'),
      products.find((p) => p.id === 'e-sony-a7c2'),
      products.find((p) => p.id === 'e-watch-ultra'),
    ].filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [products],
  );

  const smartphonesAndLaptops = useMemo(
    () =>
      products.filter((p) => p.collection === 'smartphones' || p.collection === 'laptops').slice(0, 4),
    [products],
  );

  const topDeals = useMemo(
    () => products.filter((p) => p.isTopDeal).slice(0, 4),
    [products],
  );

  const trendingItems = useMemo(() => {
    if (activeTab === 'all') return products.filter((p) => p.isTrending).slice(0, 4);
    const filtered = products.filter((p) => p.collection === activeTab);
    return filtered.slice(0, 4);
  }, [products, activeTab]);

  const recommended = useMemo(
    () => products.filter((p) => ['e-ipad-pro', 'e-airpods-pro', 'e-jbl-charge5', 'e-anker-dock'].includes(p.id)),
    [products],
  );

  const handleTabChange = (key: string) => {
    if (key === activeTab) return;
    setIsFiltering(true);
    setActiveTab(key);
    window.setTimeout(() => setIsFiltering(false), 180);
  };

  return (
    <div className="bg-[#FFFFFF] overflow-x-clip">
      {/* 1. IMMERSIVE 3D ELECTRONICS HERO */}
      <InteractiveHero />

      {/* 2. LATEST ELECTRONICS — FLOATING DRAG ZONE */}
      <section className="relative bg-[#FFFFFF] py-20 md:py-24 overflow-hidden">
        <AnimatedBackground variant="light" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
                <Zap className="w-3 h-3" strokeWidth={2} />
                Latest Electronics
              </span>
              <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
                Floating <span className="font-accent italic font-normal text-[#8B5CF6] text-[1.08em]">Flagships</span>
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="text-[14px] text-[#5C5975] max-w-sm leading-relaxed md:text-right">
                Hold and drag any gadget card inside this zone — or click once to view full hardware specs and INR pricing.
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
              <div key={p.id} className={idx % 2 === 1 ? 'lg:mt-10' : ''}>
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

      {/* 3. ALL 12 ELECTRONICS CATEGORIES */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF4FA3]/15 text-[#FF4FA3] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              Shop By Department
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              12 Tech Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.12em] uppercase text-[#4263FF] hover:text-[#FF4FA3] transition-colors"
          >
            Browse Full Store <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {COLLECTIONS.map((col, idx) => (
            <ScrollReveal key={col.slug} variant="scale" delay={Math.min(idx * 0.03, 0.25)}>
              <Link
                to={`/collections/${col.slug}`}
                className="group relative block aspect-[4/4.6] rounded-[22px] overflow-hidden bg-[#171629] border border-[#E4E0F0] hover:border-[#4263FF] transition-all"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171629]/92 via-[#171629]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#FFFFFF]">
                  <span
                    className="inline-block w-2 h-2 rounded-full mb-1.5"
                    style={{ backgroundColor: col.accent }}
                  />
                  <h3 className="font-display font-bold text-[15px] leading-tight">
                    {col.name}
                  </h3>
                  <p className="text-[10px] text-[#E9E2FF]/75 mt-0.5">{col.itemCountLabel}</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE DRAG PLAYGROUND */}
      <DraggablePlayground />

      {/* 5. NEW SMARTPHONE ARRIVALS & BEST-SELLING LAPTOPS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              Phones &amp; Compute
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              New Smartphones &amp; Best-Selling Laptops
            </h2>
          </div>
          <div className="flex gap-4">
            <Link to="/collections/smartphones" className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#4263FF] hover:text-[#FF4FA3]">
              Phones →
            </Link>
            <Link to="/collections/laptops" className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#8B5CF6] hover:text-[#FF4FA3]">
              Laptops →
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {smartphonesAndLaptops.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.06}>
              <ProductTiltCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. MULTI-VIEW PRODUCT SHOWCASE WITH HARDWARE HOTSPOTS */}
      <ProductShowcase />

      {/* 7. TOP DEALS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF4FA3] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              <Flame className="w-3 h-3" />
              Top Deals · Save Big
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              Featured Electronics Deals
            </h2>
          </div>
          <Link
            to="/shop?filter=deals"
            className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.12em] uppercase text-[#171629] hover:text-[#FF4FA3]"
          >
            All Top Deals <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topDeals.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.06}>
              <ProductTiltCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 8. PREMIUM AUDIO & GAMING ESSENTIALS BANNERS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ScrollReveal variant="left" className="lg:col-span-6">
            <Link
              to="/collections/headphones-earbuds"
              className="group grid grid-cols-1 sm:grid-cols-12 rounded-[28px] bg-electric-gradient p-7 md:p-9 text-[#FFFFFF] gap-6 items-center h-full overflow-hidden"
            >
              <div className="sm:col-span-7 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFFFFF]/20 text-[10px] font-bold tracking-[0.16em] uppercase">
                  Premium Audio Collection
                </span>
                <h3 className="font-display font-bold text-[30px] md:text-[36px] leading-[1.05]">
                  Lossless Sound. Total Silence.
                </h3>
                <p className="text-[13px] text-[#FFFFFF]/88">
                  Sony ANC over-ears, AirPods Pro &amp; JBL Wi-Fi speakers ready for studio or travel.
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase pt-2 text-[#C5F85C]">
                  Shop Audio <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
              <div className="sm:col-span-5 aspect-square rounded-[20px] overflow-hidden border-2 border-[#FFFFFF]/30">
                <img src="/images/electronics/headphones.jpg" alt="Premium wireless ANC headphones" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="right" className="lg:col-span-6">
            <Link
              to="/collections/gaming-accessories"
              className="group grid grid-cols-1 sm:grid-cols-12 rounded-[28px] bg-[#171629] p-7 md:p-9 text-[#FFFFFF] gap-6 items-center h-full overflow-hidden border border-[#322F54]"
            >
              <div className="sm:col-span-7 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.16em] uppercase">
                  Gaming Essentials
                </span>
                <h3 className="font-display font-bold text-[30px] md:text-[36px] leading-[1.05]">
                  240Hz OLED &amp; Pro Precision.
                </h3>
                <p className="text-[13px] text-[#E9E2FF]/80">
                  Tournament controllers, CNC hot-swap keyboards &amp; ultra-fast OLED displays.
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase pt-2 text-[#FF4FA3]">
                  Gear Up <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
              <div className="sm:col-span-5 aspect-square rounded-[20px] overflow-hidden border border-[#E9E2FF]/20">
                <img src="/images/electronics/gaming.jpg" alt="Gaming controller in front of ultrawide monitor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. TRENDING GADGETS (Interactive Category Filter Tabs) */}
      <section className="bg-[#F5F2FF] border-y border-[#E4E0F0] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#8B5CF6]/15 text-[#8B5CF6] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
                Trending Gadgets
              </span>
              <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
                What Creators Are Buying
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter trending gadgets"
              className="inline-flex flex-wrap gap-1.5 bg-[#FFFFFF] p-1.5 rounded-full border border-[#E4E0F0]"
            >
              {TRENDING_TABS.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTabChange(tab.key)}
                    className={`relative px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                      active ? 'text-[#FFFFFF]' : 'text-[#5C5975] hover:text-[#171629]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="trending-tab-pill"
                        transition={{ duration: 0.28, ease: EASE }}
                        className="absolute inset-0 rounded-full bg-[#171629]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isFiltering
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : trendingItems.map((product) => (
                  <motion.div
                    key={`${activeTab}-${product.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <ProductTiltCard product={product} />
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* 10. SMART HOME TECHNOLOGY & SCROLL-LINKED EDITORIAL */}
      <section ref={editorialRef} className="relative bg-playground-mesh text-[#FFFFFF] py-20 md:py-28 overflow-hidden">
        <AnimatedBackground variant="midnight" interactiveGlow={false} />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="aspect-[16/11] rounded-[30px] overflow-hidden border border-[#E9E2FF]/20">
              <motion.img
                style={{ y: editorialImgY, scale: 1.15 }}
                src="/images/electronics/smarthome.jpg"
                alt="Smart home speaker hub"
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.16em] uppercase">
              <Sparkles className="w-3 h-3" />
              Smart Home Technology
            </span>
            <h2 className="font-display font-bold text-[42px] md:text-[58px] leading-[0.98] tracking-[-0.03em]">
              Connected Living. <br />
              <span className="font-accent italic font-normal text-[#C5F85C] text-[1.12em]">
                Matter-Ready
              </span>{' '}
              Hubs.
            </h2>
            <p className="text-[15px] md:text-[16px] text-[#E9E2FF]/82 leading-[1.78] max-w-lg font-light">
              Unify spatial audio, climate sensors, and ambient automation inside privacy-first hubs built to sync effortlessly across every phone, laptop, and tablet.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <MagneticButton>
                <Link
                  to="/collections/smart-home"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#C5F85C] hover:bg-[#FFFFFF] text-[#171629] text-[12px] font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  Explore Smart Home <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <span className="inline-flex items-center gap-2 text-[12px] text-[#E9E2FF]/80">
                <ShieldCheck className="w-4 h-4 text-[#C5F85C]" />
                100% Official India Warranty
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 11. RECOMMENDED PRODUCTS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#4263FF]/12 text-[#4263FF] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
              Curated Picks
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[52px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              Recommended For Your Setup
            </h2>
          </div>
          <Link to="/shop" className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#4263FF]">
            View All →
          </Link>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommended.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.06}>
              <ProductTiltCard product={p} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 12. BRAND TIMELINE */}
      <section className="bg-[#F5F2FF] border-y border-[#E4E0F0] py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#171629] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase">
              Volt &amp; Core Lab
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[48px] leading-[1.02] text-[#171629]">
              Built for <span className="text-electric-gradient">Tech Lovers</span>
            </h2>
            <p className="text-[14px] text-[#5C5975] leading-[1.8]">
              Verified hardware, transparent INR pricing, insured express hubs, and interactive 3D exploration with zero payment friction.
            </p>
          </ScrollReveal>
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {BRAND_MILESTONES.map((m, idx) => (
              <ScrollReveal key={m.year} delay={idx * 0.07}>
                <div className="rounded-[22px] bg-[#FFFFFF] border border-[#E4E0F0] p-6 flex flex-col sm:flex-row gap-4 items-baseline">
                  <span className={`font-display font-bold text-[32px] tabular-nums leading-none shrink-0 ${idx === 0 ? 'text-[#4263FF]' : idx === 1 ? 'text-[#8B5CF6]' : 'text-[#FF4FA3]'}`}>
                    {m.year}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[20px] text-[#171629]">{m.title}</h3>
                    <p className="text-[13px] text-[#5C5975] mt-1 leading-relaxed">{m.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. TESTIMONIALS */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <ScrollReveal className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FF4FA3]/15 text-[#FF4FA3] text-[10px] font-bold tracking-[0.16em] uppercase mb-3">
            Verified Buyers
          </span>
          <h2 className="font-display font-bold text-[36px] md:text-[48px] text-[#171629]">
            Trusted Across India
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.07}>
              <figure className={`rounded-[24px] p-7 h-full flex flex-col justify-between border ${i === 1 ? 'bg-[#171629] text-[#FFFFFF] border-[#322F54]' : 'bg-[#F5F2FF] text-[#171629] border-[#E4E0F0]'}`}>
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className={`w-4 h-4 ${i === 1 ? 'text-[#C5F85C]' : 'text-[#FF4FA3]'}`} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <blockquote className="text-[15px] leading-[1.65] font-medium">&ldquo;{t.quote}&rdquo;</blockquote>
                </div>
                <figcaption className={`mt-6 pt-4 border-t ${i === 1 ? 'border-[#E9E2FF]/15' : 'border-[#E4E0F0]'}`}>
                  <p className="font-display font-bold text-[14px]">
                    {t.author} <span className={i === 1 ? 'text-[#C5F85C]' : 'text-[#4263FF]'}>· {t.location}</span>
                  </p>
                  <p className={`text-[12px] mt-0.5 ${i === 1 ? 'text-[#E9E2FF]/65' : 'text-[#5C5975]'}`}>{t.piece}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 14. NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
};
