import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  RotateCw,
  Shuffle,
  ShoppingBag,
  Check,
  Eye,
  Plus,
  Minus,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/format';
import { AnimatedBackground } from './AnimatedBackground';

interface ArenaSlot {
  productId: string;
  x: number;
  y: number;
  rotate: number;
  accent: string;
}

const PRESETS: Record<'orbit' | 'cluster' | 'showcase', ArenaSlot[]> = {
  orbit: [
    { productId: 'p-alder-vase', x: 6, y: 14, rotate: -7, accent: '#4263FF' },
    { productId: 'p-mercer-lamp', x: 26, y: 7, rotate: 4, accent: '#8B5CF6' },
    { productId: 'p-whitmore-weekender', x: 47, y: 19, rotate: -3, accent: '#FF4FA3' },
    { productId: 'p-kanso-tea', x: 68, y: 9, rotate: 6, accent: '#C5F85C' },
    { productId: 'p-sutton-blanket', x: 78, y: 46, rotate: -5, accent: '#4263FF' },
  ],
  cluster: [
    { productId: 'p-alder-vase', x: 20, y: 20, rotate: -10, accent: '#4263FF' },
    { productId: 'p-mercer-lamp', x: 34, y: 12, rotate: -3, accent: '#8B5CF6' },
    { productId: 'p-whitmore-weekender', x: 47, y: 24, rotate: 4, accent: '#FF4FA3' },
    { productId: 'p-kanso-tea', x: 59, y: 14, rotate: 10, accent: '#C5F85C' },
    { productId: 'p-sutton-blanket', x: 38, y: 44, rotate: -2, accent: '#4263FF' },
  ],
  showcase: [
    { productId: 'p-alder-vase', x: 4, y: 20, rotate: 0, accent: '#4263FF' },
    { productId: 'p-mercer-lamp', x: 23, y: 20, rotate: 0, accent: '#8B5CF6' },
    { productId: 'p-whitmore-weekender', x: 42, y: 20, rotate: 0, accent: '#FF4FA3' },
    { productId: 'p-kanso-tea', x: 61, y: 20, rotate: 0, accent: '#C5F85C' },
    { productId: 'p-sutton-blanket', x: 80, y: 20, rotate: 0, accent: '#4263FF' },
  ],
};

export const DraggablePlayground: React.FC = () => {
  const { getProductById, addToCart, setQuickViewProductId } = useStore();
  const arenaRef = useRef<HTMLDivElement>(null);

  const [preset, setPreset] = useState<'orbit' | 'cluster' | 'showcase' | 'chaos'>('orbit');
  const [slots, setSlots] = useState<ArenaSlot[]>(PRESETS.orbit);
  const [epoch, setEpoch] = useState(0);
  const [selectedId, setSelectedId] = useState('p-mercer-lamp');
  const [scales, setScales] = useState<Record<string, number>>({});
  const [zOrders, setZOrders] = useState<Record<string, number>>({});
  const [addedFlash, setAddedFlash] = useState<string | null>(null);

  const bringFront = (productId: string) => {
    setSelectedId(productId);
    setZOrders((prev) => ({
      ...prev,
      [productId]: Math.max(10, ...Object.values(prev)) + 1,
    }));
  };

  const applyPreset = (name: 'orbit' | 'cluster' | 'showcase') => {
    setPreset(name);
    setSlots(PRESETS[name]);
    setScales({});
    setEpoch((e) => e + 1);
  };

  const scatterRandomly = () => {
    setPreset('chaos');
    setSlots((prev) =>
      prev.map((slot, idx) => ({
        ...slot,
        x: Math.round(5 + ((idx * 17 + Math.random() * 14) % 72)),
        y: Math.round(8 + Math.random() * 44),
        rotate: Math.round(-22 + Math.random() * 44),
      })),
    );
    setEpoch((e) => e + 1);
  };

  const rotateSelected = (delta: number) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.productId === selectedId
          ? { ...s, rotate: Math.max(-45, Math.min(45, s.rotate + delta)) }
          : s,
      ),
    );
  };

  const scaleSelected = (delta: number) => {
    setScales((prev) => {
      const cur = prev[selectedId] ?? 1;
      return { ...prev, [selectedId]: Math.max(0.8, Math.min(1.25, Math.round((cur + delta) * 100) / 100)) };
    });
  };

  const selectedProduct = getProductById(selectedId);
  const selectedSlot = slots.find((s) => s.productId === selectedId);
  const selectedScale = scales[selectedId] ?? 1;

  const handleAdd = () => {
    if (!selectedProduct) return;
    addToCart(selectedProduct.id, 1, selectedProduct.selectedDefaultFinish, false);
    setAddedFlash(selectedProduct.id);
    window.setTimeout(() => setAddedFlash(null), 1500);
  };

  return (
    <section
      id="playground"
      className="relative bg-[#171629] text-[#FFFFFF] py-20 md:py-28 overflow-hidden scroll-mt-20"
    >
      <AnimatedBackground variant="midnight" interactiveGlow={false} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.18em] uppercase mb-4">
              <Sparkles className="w-3 h-3" strokeWidth={2} />
              Interactive Sandbox
            </span>
            <h2 className="font-display font-bold text-[40px] md:text-[56px] leading-[0.98] tracking-[-0.03em]">
              Drag the <span className="text-lime-gradient">Playground</span>
            </h2>
            <p className="text-[14px] md:text-[15px] text-[#E9E2FF]/75 mt-3 max-w-xl font-light leading-relaxed">
              Grab any studio object or floating sticker below, toss it with spring physics, rotate &amp; resize your composition, or hit Scatter for happy accidents.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['orbit', 'cluster', 'showcase'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => applyPreset(p)}
                className={`px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase border transition-all ${
                  preset === p
                    ? 'bg-[#4263FF] border-[#4263FF] text-[#FFFFFF]'
                    : 'border-[#E9E2FF]/20 text-[#E9E2FF] hover:border-[#C5F85C]'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={scatterRandomly}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4FA3] hover:bg-[#ff66af] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5" strokeWidth={1.8} />
              Scatter
            </button>
            <button
              type="button"
              onClick={() => applyPreset('orbit')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E9E2FF]/20 hover:bg-[#FFFFFF] hover:text-[#171629] text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
              Reset
            </button>
          </div>
        </div>

        {/* Bounded Interactive Drag Arena */}
        <div
          ref={arenaRef}
          className="relative w-full h-[500px] sm:h-[580px] md:h-[620px] rounded-[28px] border border-[#E9E2FF]/20 bg-[#1D1B36]/75 backdrop-blur-xl overflow-hidden select-none shadow-[0_32px_90px_-30px_rgba(0,0,0,0.75)]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(233,226,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(233,226,255,0.06) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        >
          {/* Decorative oversized bg type */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <span className="font-display font-bold text-[88px] sm:text-[150px] lg:text-[210px] tracking-[-0.06em] text-[#FFFFFF]/[0.04] leading-none">
              PLAY
            </span>
          </div>

          {/* Draggable geometric sticker pills */}
          <motion.div
            key={`sticker-a-${epoch}`}
            drag
            dragConstraints={arenaRef}
            dragElastic={0.2}
            whileDrag={{ scale: 1.15 }}
            data-cursor="drag"
            className="hidden sm:flex absolute top-7 right-12 z-20 cursor-grab active:cursor-grabbing px-4 py-2 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.18em] uppercase shadow-lg touch-none"
          >
            ✦ Limited Edition
          </motion.div>
          <motion.div
            key={`sticker-b-${epoch}`}
            drag
            dragConstraints={arenaRef}
            dragElastic={0.2}
            whileDrag={{ scale: 1.15 }}
            data-cursor="drag"
            className="hidden sm:flex absolute bottom-10 left-10 z-20 cursor-grab active:cursor-grabbing w-16 h-16 rounded-full bg-electric-gradient items-center justify-center text-[9px] font-bold tracking-[0.12em] uppercase text-[#FFFFFF] shadow-lg touch-none"
          >
            DROP<br />32
          </motion.div>

          {/* Draggable Product Plates */}
          {slots.map((slot, idx) => {
            const product = getProductById(slot.productId);
            if (!product) return null;
            const isSelected = selectedId === slot.productId;
            const zIndex = zOrders[slot.productId] ?? idx + 2;
            const scale = scales[slot.productId] ?? 1;

            return (
              <motion.div
                key={`${slot.productId}-${epoch}`}
                drag
                dragConstraints={arenaRef}
                dragElastic={0.14}
                dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
                onPointerDown={() => bringFront(slot.productId)}
                animate={{ rotate: slot.rotate, scale }}
                whileDrag={{ scale: scale * 1.06 }}
                transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                data-cursor="drag"
                style={{
                  left: `${slot.x}%`,
                  top: `${slot.y}%`,
                  zIndex,
                }}
                className="absolute w-[142px] sm:w-[172px] md:w-[198px] cursor-grab active:cursor-grabbing touch-none"
              >
                <div
                  className="rounded-[20px] p-2.5 bg-[#FFFFFF] text-[#171629] transition-shadow"
                  style={{
                    boxShadow: isSelected
                      ? `0 0 0 2.5px ${slot.accent}, 0 26px 60px -18px rgba(0,0,0,0.65)`
                      : '0 20px 44px -18px rgba(0,0,0,0.55)',
                  }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[13px] bg-[#E9E2FF] pointer-events-none">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                    <span
                      style={{ backgroundColor: slot.accent }}
                      className={`absolute top-2 left-2 w-2.5 h-2.5 rounded-full ring-2 ring-[#FFFFFF]`}
                    />
                  </div>
                  <div className="px-1 pt-2.5 pb-0.5 flex items-baseline justify-between gap-2 pointer-events-none">
                    <span className="font-display text-[12px] font-semibold truncate">
                      {product.name.split(' ').slice(0, 2).join(' ')}
                    </span>
                    <span className="text-[11px] font-bold text-[#4263FF] tabular-nums shrink-0">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Active Object Dock */}
        {selectedProduct && selectedSlot && (
          <div className="mt-5 rounded-[22px] glass-dark px-5 md:px-7 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-12 h-14 object-cover rounded-[10px] shrink-0 border border-[#E9E2FF]/20"
              />
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#C5F85C] font-semibold">
                  Active Object
                </p>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <Link
                    to={`/product/${selectedProduct.slug}`}
                    className="font-display text-[20px] font-semibold text-[#FFFFFF] hover:text-[#C5F85C] truncate"
                  >
                    {selectedProduct.name}
                  </Link>
                  <span className="text-[14px] text-[#E9E2FF]/80 tabular-nums">
                    {formatCurrency(selectedProduct.price)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Rotate */}
              <div className="inline-flex items-center rounded-full border border-[#E9E2FF]/20 bg-[#171629]/60 h-10 px-1">
                <button
                  type="button"
                  onClick={() => rotateSelected(-10)}
                  aria-label="Rotate left"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#4263FF] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] tabular-nums w-10 text-center text-[#E9E2FF]">
                  {selectedSlot.rotate}°
                </span>
                <button
                  type="button"
                  onClick={() => rotateSelected(10)}
                  aria-label="Rotate right"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#4263FF] transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Scale */}
              <div className="inline-flex items-center rounded-full border border-[#E9E2FF]/20 bg-[#171629]/60 h-10 px-1">
                <button
                  type="button"
                  onClick={() => scaleSelected(-0.1)}
                  aria-label="Scale down"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#8B5CF6] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] tabular-nums w-11 text-center text-[#E9E2FF]">
                  {selectedScale.toFixed(1)}×
                </span>
                <button
                  type="button"
                  onClick={() => scaleSelected(0.1)}
                  aria-label="Scale up"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#8B5CF6] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setQuickViewProductId(selectedProduct.id)}
                className="h-10 px-4 rounded-full border border-[#E9E2FF]/25 hover:border-[#FFFFFF] text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                Inspect
              </button>

              <button
                type="button"
                onClick={handleAdd}
                className="h-10 px-5 rounded-full bg-[#C5F85C] hover:bg-[#FFFFFF] text-[#171629] text-[11px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 transition-colors"
              >
                {addedFlash === selectedProduct.id ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
                    Add to Bag
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
