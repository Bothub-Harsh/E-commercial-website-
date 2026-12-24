import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ZoomIn,
  RotateCcw,
  ShoppingBag,
  Check,
  Heart,
  ArrowRight,
  MoveHorizontal,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/format';
import { MagneticButton } from './MagneticButton';

interface Hotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

interface ShowcaseConfig {
  productId: string;
  tag: string;
  hotspots: Hotspot[];
}

const SHOWCASE_CONFIGS: ShowcaseConfig[] = [
  {
    productId: 'e-iphone-16-pro',
    tag: 'Flagship Smartphone',
    hotspots: [
      { id: 's1', x: 44, y: 30, title: '6.9" Super Retina XDR', detail: '120Hz ProMotion OLED with thinner borders and Ceramic Shield.' },
      { id: 's2', x: 52, y: 58, title: 'A18 Pro 3nm Chip', detail: 'Console-class ray tracing and dedicated Neural Engine compute.' },
      { id: 's3', x: 35, y: 72, title: 'Grade 5 Titanium Frame', detail: 'Aerospace brushed edge paired with Camera Control capture button.' },
    ],
  },
  {
    productId: 'e-macbook-m4',
    tag: 'Creator Ultrabook',
    hotspots: [
      { id: 'v1', x: 50, y: 35, title: 'Liquid Retina P3 Display', detail: '500 nits brightness with factory color accuracy for photo & code.' },
      { id: 'v2', x: 50, y: 65, title: 'Apple M4 Silicon', detail: 'Fanless silent 10-core CPU with 16GB unified memory & 18-hr battery.' },
    ],
  },
  {
    productId: 'e-sony-xm5',
    tag: 'Studio ANC Audio',
    hotspots: [
      { id: 'w1', x: 50, y: 24, title: 'Soft-Fit Headband', detail: 'Lightweight synthetic leather engineered for all-day flight comfort.' },
      { id: 'w2', x: 36, y: 64, title: 'Dual-Processor 8-Mic ANC', detail: 'Adaptive noise cancellation with 30-hr battery & LDAC lossless audio.' },
    ],
  },
];

export const ProductShowcase: React.FC = () => {
  const { getProductById, addToCart, isWishlisted, toggleWishlist } = useStore();
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);

  const [configIdx, setConfigIdx] = useState(0);
  const [viewIdx, setViewIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [hotspotId, setHotspotId] = useState(SHOWCASE_CONFIGS[0].hotspots[0].id);
  const [addedFlash, setAddedFlash] = useState(false);

  const config = SHOWCASE_CONFIGS[configIdx];
  const product = getProductById(config.productId);
  const views = product?.images ?? [];
  const activeSrc = views[viewIdx] ?? views[0];
  const activeHotspot =
    config.hotspots.find((h) => h.id === hotspotId) ?? config.hotspots[0];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 24 });
  const sy = useSpring(py, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotateX = useTransform(sy, [-1, 1], [7, -7]);

  const switchConfig = (idx: number) => {
    setConfigIdx(idx);
    setViewIdx(0);
    setZoom(1);
    setHotspotId(SHOWCASE_CONFIGS[idx].hotspots[0].id);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || views.length <= 1) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 45) {
      setViewIdx((prev) =>
        dx < 0 ? (prev + 1) % views.length : (prev - 1 + views.length) % views.length,
      );
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  if (!product) return null;
  const saved = isWishlisted(product.id);

  return (
    <section className="relative bg-[#F5F2FF] py-20 md:py-28 overflow-hidden border-y border-[#E4E0F0]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#4263FF] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase mb-4">
              Multi-View Inspector
            </span>
            <h2 className="font-display font-bold text-[38px] md:text-[54px] leading-[1.0] tracking-[-0.03em] text-[#171629]">
              Drag to <span className="text-electric-gradient">Switch Angles</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SHOWCASE_CONFIGS.map((c, idx) => {
              const p = getProductById(c.productId);
              if (!p) return null;
              return (
                <button
                  key={c.productId}
                  type="button"
                  onClick={() => switchConfig(idx)}
                  className={`px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase border transition-all ${
                    idx === configIdx
                      ? 'bg-[#171629] text-[#C5F85C] border-[#171629]'
                      : 'bg-[#FFFFFF] text-[#171629] border-[#E4E0F0] hover:border-[#4263FF]'
                  }`}
                >
                  {p.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interactive Multi-View Stage */}
          <div className="lg:col-span-7 space-y-4">
            <div style={{ perspective: 1100 }}>
              <motion.div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerMove={handlePointerMove}
                onPointerLeave={() => {
                  px.set(0);
                  py.set(0);
                  dragStartX.current = null;
                }}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                data-cursor="rotate"
                className="relative aspect-[4/4.2] sm:aspect-[16/12] w-full rounded-[28px] overflow-hidden bg-[#FFFFFF] border-2 border-[#FFFFFF] shadow-[0_32px_75px_-28px_rgba(66,99,255,0.34)] select-none touch-pan-y cursor-grab active:cursor-grabbing will-change-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSrc}
                    src={activeSrc}
                    alt={`${product.name} view ${viewIdx + 1}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: zoom }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark text-[10px] font-semibold tracking-[0.14em] uppercase text-[#FFFFFF]">
                  <MoveHorizontal className="w-3.5 h-3.5 text-[#C5F85C]" strokeWidth={1.8} />
                  View {viewIdx + 1} / {views.length} · Drag horizontally
                </div>

                {/* Material Hotspots on primary view */}
                {viewIdx === 0 &&
                  config.hotspots.map((spot) => {
                    const active = hotspotId === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHotspotId(spot.id);
                        }}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        aria-label={`Inspect ${spot.title}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center z-20"
                      >
                        <span
                          className={`absolute inset-0 rounded-full border-2 border-[#FF4FA3] ${
                            active ? 'scale-125 bg-[#FF4FA3]/25' : 'animate-ping opacity-60'
                          }`}
                        />
                        <span
                          className={`relative w-3.5 h-3.5 rounded-full border-2 border-[#FFFFFF] ${
                            active ? 'bg-[#C5F85C]' : 'bg-[#4263FF]'
                          }`}
                        />
                      </button>
                    );
                  })}

                {viewIdx === 0 && activeHotspot && (
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[290px] rounded-[18px] glass-dark p-4 text-[#FFFFFF] z-20">
                    <p className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#C5F85C]">
                      Detail Hotspot
                    </p>
                    <p className="font-display text-[17px] font-semibold mt-0.5">{activeHotspot.title}</p>
                    <p className="text-[12px] text-[#E9E2FF]/85 mt-1 leading-relaxed">
                      {activeHotspot.detail}
                    </p>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Thumbnail & Zoom Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFFFFF] rounded-[18px] border border-[#E4E0F0] p-3">
              <div className="flex gap-2">
                {views.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setViewIdx(i)}
                    className={`w-14 h-16 rounded-[10px] overflow-hidden border-2 transition-all ${
                      viewIdx === i
                        ? 'border-[#4263FF] scale-105'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 pr-2">
                <ZoomIn className="w-4 h-4 text-[#8B5CF6]" strokeWidth={1.8} />
                <input
                  type="range"
                  aria-label="Zoom level"
                  min={1}
                  max={1.8}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-28 accent-[#4263FF] cursor-pointer"
                />
                <span className="text-[11px] font-bold tabular-nums text-[#171629] w-8">
                  {zoom.toFixed(1)}×
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setViewIdx(0);
                  }}
                  aria-label="Reset view"
                  className="w-8 h-8 rounded-full bg-[#F5F2FF] hover:bg-[#E9E2FF] flex items-center justify-center text-[#171629]"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.16em] uppercase">
              {config.tag}
            </span>
            <h3 className="font-display font-bold text-[38px] md:text-[46px] leading-[1.03] text-[#171629]">
              {product.name}
            </h3>
            <p className="font-display text-[30px] font-bold text-electric-gradient tabular-nums">
              {formatCurrency(product.price)}
            </p>
            <p className="text-[14px] md:text-[15px] text-[#5C5975] leading-[1.75]">
              {product.description}
            </p>

            <div className="p-4 rounded-[16px] bg-[#FFFFFF] border border-[#E4E0F0] text-[12px] text-[#5C5975]">
              <strong className="text-[#171629]">Authentic multi-view presentation:</strong>{' '}
              Drag horizontally to flip between actual studio and editorial photographs of this piece (no synthetic 360° fake spin).
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton className="flex-1 min-w-[200px]">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id, 1, product.selectedDefaultFinish, true);
                    setAddedFlash(true);
                    window.setTimeout(() => setAddedFlash(false), 1500);
                  }}
                  className={`w-full py-4 rounded-full text-[12px] font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors ${
                    addedFlash
                      ? 'bg-[#C5F85C] text-[#171629]'
                      : 'bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF]'
                  }`}
                >
                  {addedFlash ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={2.4} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
                      Add to Bag
                    </>
                  )}
                </button>
              </MagneticButton>

              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-colors ${
                  saved
                    ? 'bg-[#FF4FA3] border-[#FF4FA3] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#E4E0F0] text-[#171629] hover:border-[#FF4FA3]'
                }`}
              >
                <Heart className="w-5 h-5" strokeWidth={1.8} fill={saved ? 'currentColor' : 'none'} />
              </motion.button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase text-[#4263FF] hover:text-[#FF4FA3] transition-colors"
            >
              Open Full Specification Page
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
