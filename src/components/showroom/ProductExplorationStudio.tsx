import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ZoomIn,
  RotateCcw,
  Heart,
  ShoppingBag,
  Check,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/format';
import { MagneticButton } from './MagneticButton';

interface StudioHotspot {
  id: string;
  x: number; // %
  y: number; // %
  title: string;
  detail: string;
}

interface StudioProfile {
  productId: string;
  views: { label: string; src: string }[];
  hotspots: StudioHotspot[];
  materialTag: string;
}

const STUDIO_PROFILES: StudioProfile[] = [
  {
    productId: 'p-mercer-lamp',
    materialTag: 'Unlacquered Brass · Belgian Linen',
    views: [
      { label: 'Studio Plinth', src: '/images/prod-lamp.jpg' },
      { label: 'In Situ Room', src: '/images/editorial-living.jpg' },
      { label: 'Evening Study', src: '/images/banner-story.jpg' },
    ],
    hotspots: [
      {
        id: 'shade',
        x: 50,
        y: 30,
        title: 'Hand-Pleated Drum Shade',
        detail: 'Knife-pleated natural Belgian linen softens warm 2700K filament light with zero harsh glare.',
      },
      {
        id: 'stem',
        x: 50,
        y: 62,
        title: 'Turned Solid Brass Stem',
        detail: 'Machined unlacquered brass column engineered in Birmingham to deepen into a honeyed patina.',
      },
      {
        id: 'base',
        x: 50,
        y: 78,
        title: 'Weighted Felt Base',
        detail: 'Substantial turned foot pad lined in dark wool felt protects oak, travertine, and lacquer surfaces.',
      },
    ],
  },
  {
    productId: 'p-alder-vase',
    materialTag: 'Shigaraki Iron-Flecked Stoneware',
    views: [
      { label: 'Studio Plinth', src: '/images/prod-vase.jpg' },
      { label: 'Hero Vignette', src: '/images/hero-main.jpg' },
      { label: 'At the Kiln', src: '/images/banner-craft.jpg' },
    ],
    hotspots: [
      {
        id: 'rim',
        x: 50,
        y: 31,
        title: 'Hand-Turned Tapered Rim',
        detail: 'Shaped on the wheel to gather single architectural branches or wide seasonal stems effortlessly.',
      },
      {
        id: 'fluting',
        x: 50,
        y: 56,
        title: 'Carved Vertical Fluting',
        detail: 'Every rib is carved by hand while leather-hard to capture directional morning shadow.',
      },
      {
        id: 'interior',
        x: 42,
        y: 74,
        title: 'Watertight Satin Glaze',
        detail: 'Sealed internally with clear vitrified glaze while leaving the exterior raw and matte.',
      },
    ],
  },
  {
    productId: 'p-whitmore-weekender',
    materialTag: 'Vegetable-Tanned Tuscan Hide',
    views: [
      { label: 'Studio Plinth', src: '/images/prod-weekender.jpg' },
      { label: 'Travel Companion', src: '/images/banner-story.jpg' },
    ],
    hotspots: [
      {
        id: 'handle',
        x: 50,
        y: 36,
        title: 'Rolled Saddle Handles',
        detail: 'Reinforced leather-wrapped grip hand-stitched with waxed linen thread for decades of carry.',
      },
      {
        id: 'hardware',
        x: 24,
        y: 56,
        title: 'Sand-Cast Brass Hardware',
        detail: 'Solid brushed-brass buckles and swivel clasps engineered without hollow plating.',
      },
      {
        id: 'grain',
        x: 62,
        y: 62,
        title: 'Full-Grain Tuscan Calfskin',
        detail: 'Bark-tanned outside Florence so natural markings enrich cleanly with every journey.',
      },
    ],
  },
  {
    productId: 'p-sutton-blanket',
    materialTag: 'Scottish Extra-Fine Merino',
    views: [
      { label: 'Studio Plinth', src: '/images/prod-blanket.jpg' },
      { label: 'Living Room', src: '/images/editorial-living.jpg' },
    ],
    hotspots: [
      {
        id: 'weave',
        x: 52,
        y: 44,
        title: 'Herringbone Twill Weave',
        detail: 'Interlaced forest green and oatmeal merino yarn loomed slowly in Hawick, Scotland.',
      },
      {
        id: 'fringe',
        x: 34,
        y: 68,
        title: 'Hand-Twisted Tassels',
        detail: '8 cm combed wool fringe tied securely at both ends for timeless architectural drape.',
      },
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export const ProductExplorationStudio: React.FC = () => {
  const { getProductById, addToCart, isWishlisted, toggleWishlist } = useStore();
  const frameRef = useRef<HTMLDivElement>(null);

  const [profileIndex, setProfileIndex] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(STUDIO_PROFILES[0].hotspots[0].id);
  const [zoom, setZoom] = useState(1);
  const [manualYaw, setManualYaw] = useState(0);
  const [addedFlash, setAddedFlash] = useState(false);

  const profile = STUDIO_PROFILES[profileIndex];
  const product = getProductById(profile.productId);
  const activeView = profile.views[viewIndex] ?? profile.views[0];
  const activeHotspot =
    profile.hotspots.find((h) => h.id === activeHotspotId) ?? profile.hotspots[0];

  // Layered 2.5D pointer tilt physics
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(py, { stiffness: 180, damping: 24 });

  const tiltY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const tiltX = useTransform(smoothY, [-1, 1], [6, -6]);
  const sheenX = useTransform(smoothX, [-1, 1], ['15%', '85%']);
  const sheenY = useTransform(smoothY, [-1, 1], ['15%', '85%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(255,248,232,0.55) 0%, transparent 58%)`,
  );

  const selectProfile = (idx: number) => {
    setProfileIndex(idx);
    setViewIndex(0);
    setActiveHotspotId(STUDIO_PROFILES[idx].hotspots[0].id);
    setZoom(1);
    setManualYaw(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  if (!product) return null;
  const saved = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product.id, 1, product.selectedDefaultFinish, true);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1600);
  };

  return (
    <section
      id="exploration-studio"
      className="bg-[#1D2E26] text-[#F8F5EF] py-20 md:py-28 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F8F5EF]/15 mb-12">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#D9C7A3] mb-3 flex items-center gap-2">
              <Compass className="w-3.5 h-3.5 text-[#B49A68]" strokeWidth={1.4} />
              Layered Inspection Studio
            </p>
            <h2 className="font-serif text-[38px] md:text-[52px] leading-[1.06] text-[#F8F5EF]">
              Examine Every Detail
            </h2>
          </div>

          {/* Specimen Selector Rail */}
          <div className="flex flex-wrap gap-2">
            {STUDIO_PROFILES.map((item, idx) => {
              const p = getProductById(item.productId);
              if (!p) return null;
              const active = idx === profileIndex;
              return (
                <button
                  key={item.productId}
                  type="button"
                  onClick={() => selectProfile(idx)}
                  className={`relative px-4 py-2.5 text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                    active
                      ? 'bg-[#F8F5EF] text-[#252522] border-[#F8F5EF]'
                      : 'border-[#F8F5EF]/20 text-[#D7D2C6] hover:border-[#B49A68] hover:text-[#F8F5EF]'
                  }`}
                >
                  {p.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Interactive 2.5D Perspective Stage */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div
              className="relative"
              style={{ perspective: 1200 }}
            >
              <motion.div
                ref={frameRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{
                  rotateX: tiltX,
                  rotateY: manualYaw !== 0 ? manualYaw : tiltY,
                  transformStyle: 'preserve-3d',
                }}
                data-cursor="explore"
                className="relative aspect-[4/4.3] sm:aspect-[4/3.6] w-full overflow-hidden border border-[#B49A68]/40 bg-[#263C32] will-change-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeView.src}
                    src={activeView.src}
                    alt={`${product.name} — ${activeView.label}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: zoom }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="w-full h-full object-cover select-none"
                    draggable={false}
                  />
                </AnimatePresence>

                {/* Dynamic Pointer Lighting Sheen */}
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-45 mix-blend-soft-light"
                  style={{ background: sheenBg }}
                />

                {/* View label top left */}
                <div className="absolute top-4 left-4 bg-[#1D2E26]/85 backdrop-blur-sm border border-[#B49A68]/50 px-3 py-1.5 text-[9px] tracking-[0.2em] uppercase text-[#E9DFC9]">
                  {activeView.label} · {zoom.toFixed(1)}×
                </div>

                {/* Clickable Material Hotspots (only on primary plinth studio view) */}
                {viewIndex === 0 &&
                  profile.hotspots.map((spot) => {
                    const isActive = activeHotspot.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        aria-label={`Inspect ${spot.title}`}
                        aria-pressed={isActive}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center z-20 group"
                      >
                        <span
                          className={`absolute inset-0 rounded-full border border-[#B49A68] transition-transform duration-500 ${
                            isActive ? 'scale-125 bg-[#B49A68]/25' : 'animate-ping opacity-55'
                          }`}
                        />
                        <span
                          className={`relative w-3 h-3 rounded-full border border-[#F8F5EF] transition-colors ${
                            isActive ? 'bg-[#B49A68]' : 'bg-[#263C32] group-hover:bg-[#B49A68]'
                          }`}
                        />
                      </button>
                    );
                  })}

                {/* Active Hotspot Editorial Card */}
                {viewIndex === 0 && activeHotspot && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHotspot.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[300px] bg-[#1D2E26]/94 backdrop-blur-md border border-[#B49A68]/60 p-4 z-20"
                    >
                      <p className="text-[9px] tracking-[0.22em] uppercase text-[#D9C7A3]">
                        Material Note
                      </p>
                      <p className="font-serif text-[20px] text-[#F8F5EF] leading-snug mt-0.5">
                        {activeHotspot.title}
                      </p>
                      <p className="text-[12px] text-[#D7D2C6] leading-relaxed font-light mt-1.5">
                        {activeHotspot.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            </div>

            {/* Studio Control Console (View Switcher + Zoom + Tilt Sliders) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#263C32] border border-[#F8F5EF]/15 p-4 items-center">
              <div className="sm:col-span-5 flex flex-wrap gap-1.5">
                {profile.views.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setViewIndex(i)}
                    className={`px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase border transition-colors ${
                      viewIndex === i
                        ? 'bg-[#B49A68] text-[#1D2E26] border-[#B49A68] font-medium'
                        : 'border-[#F8F5EF]/20 text-[#D7D2C6] hover:border-[#B49A68]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              <div className="sm:col-span-3 flex items-center gap-2.5">
                <ZoomIn className="w-3.5 h-3.5 text-[#B49A68] shrink-0" strokeWidth={1.5} />
                <label htmlFor="studio-zoom" className="sr-only">Zoom level</label>
                <input
                  id="studio-zoom"
                  type="range"
                  min={1}
                  max={1.75}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#B49A68] h-1 cursor-pointer"
                />
                <span className="text-[10px] tabular-nums text-[#E9DFC9] w-7">
                  {zoom.toFixed(1)}×
                </span>
              </div>

              <div className="sm:col-span-3 flex items-center gap-2">
                <span className="text-[9px] tracking-[0.16em] uppercase text-[#BFC5BE] shrink-0">
                  Tilt
                </span>
                <label htmlFor="studio-tilt" className="sr-only">Perspective tilt</label>
                <input
                  id="studio-tilt"
                  type="range"
                  min={-14}
                  max={14}
                  step={1}
                  value={manualYaw}
                  onChange={(e) => setManualYaw(Number(e.target.value))}
                  className="w-full accent-[#B49A68] h-1 cursor-pointer"
                />
              </div>

              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setManualYaw(0);
                  }}
                  title="Reset view"
                  aria-label="Reset zoom and tilt"
                  className="w-8 h-8 border border-[#F8F5EF]/20 hover:border-[#B49A68] flex items-center justify-center text-[#E9DFC9]"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.4} />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Details & Actions */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#B49A68]">
                {profile.materialTag}
              </p>
              <h3 className="font-serif text-[40px] md:text-[48px] leading-[1.06] text-[#F8F5EF] mt-2">
                {product.name}
              </h3>
              <p className="font-serif text-[28px] text-[#E9DFC9] tabular-nums mt-3">
                {formatCurrency(product.price)}
              </p>
              <p className="text-[14px] leading-[1.82] text-[#D7D2C6] font-light mt-5">
                {product.description}
              </p>
            </div>

            {/* Hotspot quick-list for keyboard / touch clarity */}
            <div className="border-t border-[#F8F5EF]/15 pt-5 space-y-2.5">
              <p className="text-[9px] tracking-[0.24em] uppercase text-[#BFC5BE] mb-3">
                Key Study Points
              </p>
              {profile.hotspots.map((spot, idx) => {
                const active = activeHotspot.id === spot.id && viewIndex === 0;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => {
                      setViewIndex(0);
                      setActiveHotspotId(spot.id);
                    }}
                    className={`w-full text-left py-2.5 px-3.5 border transition-colors flex items-baseline justify-between gap-4 ${
                      active
                        ? 'border-[#B49A68] bg-[#263C32]'
                        : 'border-[#F8F5EF]/12 hover:border-[#F8F5EF]/35'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-[10px] tabular-nums text-[#B49A68]">0{idx + 1}</span>
                      <span className="font-serif text-[19px] text-[#F8F5EF]">{spot.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <MagneticButton className="flex-1 min-w-[200px]">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full h-13 py-4 bg-[#F8F5EF] hover:bg-[#F1EBDD] text-[#252522] text-[11px] tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {addedFlash ? (
                    <>
                      <Check className="w-4 h-4 text-[#263C32]" strokeWidth={1.7} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.4} />
                      Add to Bag
                    </>
                  )}
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-13 h-13 py-4 border flex items-center justify-center transition-colors ${
                  saved
                    ? 'bg-[#B49A68] border-[#B49A68] text-[#1D2E26]'
                    : 'border-[#F8F5EF]/30 text-[#F8F5EF] hover:border-[#B49A68]'
                }`}
              >
                <Heart className="w-4 h-4" strokeWidth={1.4} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#E9DFC9] border-b border-[#B49A68]/60 pb-1 hover:text-[#FFFFFF]"
            >
              View Full Specification Sheet
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </Link>

            <p className="text-[11px] text-[#9DA59C] font-light">
              Note: This studio uses layered editorial photography with perspective lighting rather than a synthetic 3D mesh, preserving authentic clay, brass, and textile texture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
