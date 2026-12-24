import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  RotateCw,
  ShoppingBag,
  Check,
  Eye,
  Move,
  Layers,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/format';

interface StagePieceConfig {
  productId: string;
  initialX: number; // % from left
  initialY: number; // % from top
  initialRotate: number;
  zBase: number;
  widthClass: string;
  labelTag: string;
}

const DEFAULT_STAGE_LAYOUT: StagePieceConfig[] = [
  {
    productId: 'p-alder-vase',
    initialX: 7,
    initialY: 14,
    initialRotate: -3,
    zBase: 2,
    widthClass: 'w-[145px] sm:w-[175px] md:w-[205px]',
    labelTag: '01 · Stoneware',
  },
  {
    productId: 'p-mercer-lamp',
    initialX: 29,
    initialY: 8,
    initialRotate: 2,
    zBase: 3,
    widthClass: 'w-[155px] sm:w-[185px] md:w-[215px]',
    labelTag: '02 · Lighting',
  },
  {
    productId: 'p-kanso-tea',
    initialX: 52,
    initialY: 18,
    initialRotate: -2,
    zBase: 4,
    widthClass: 'w-[145px] sm:w-[175px] md:w-[200px]',
    labelTag: '03 · Tea Ritual',
  },
  {
    productId: 'p-cedar-candle',
    initialX: 74,
    initialY: 10,
    initialRotate: 4,
    zBase: 5,
    widthClass: 'w-[130px] sm:w-[155px] md:w-[180px]',
    labelTag: '04 · Apothecary',
  },
  {
    productId: 'p-sutton-blanket',
    initialX: 60,
    initialY: 50,
    initialRotate: -4,
    zBase: 1,
    widthClass: 'w-[145px] sm:w-[175px] md:w-[195px]',
    labelTag: '05 · Merino',
  },
];

const GALLERY_CASCADE_LAYOUT: Record<string, { x: number; y: number; r: number }> = {
  'p-alder-vase': { x: 4, y: 10, r: -6 },
  'p-mercer-lamp': { x: 22, y: 20, r: -2 },
  'p-kanso-tea': { x: 40, y: 12, r: 2 },
  'p-cedar-candle': { x: 58, y: 26, r: 5 },
  'p-sutton-blanket': { x: 75, y: 16, r: -4 },
};

const SYMMETRY_LAYOUT: Record<string, { x: number; y: number; r: number }> = {
  'p-alder-vase': { x: 5, y: 22, r: 0 },
  'p-mercer-lamp': { x: 24, y: 16, r: 0 },
  'p-kanso-tea': { x: 43, y: 22, r: 0 },
  'p-cedar-candle': { x: 62, y: 16, r: 0 },
  'p-sutton-blanket': { x: 79, y: 22, r: 0 },
};

export const DraggableShowroomStage: React.FC = () => {
  const { getProductById, addToCart, setQuickViewProductId } = useStore();
  const boundsRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState<string>('p-mercer-lamp');
  const [rotations, setRotations] = useState<Record<string, number>>(() =>
    Object.fromEntries(DEFAULT_STAGE_LAYOUT.map((p) => [p.productId, p.initialRotate])),
  );
  const [zOrders, setZOrders] = useState<Record<string, number>>(() =>
    Object.fromEntries(DEFAULT_STAGE_LAYOUT.map((p) => [p.productId, p.zBase])),
  );
  const [coords, setCoords] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(
      DEFAULT_STAGE_LAYOUT.map((p) => [p.productId, { x: p.initialX, y: p.initialY }]),
    ),
  );
  const [resetEpoch, setResetEpoch] = useState(0);
  const [addedFlash, setAddedFlash] = useState<string | null>(null);
  const [presetName, setPresetName] = useState<'default' | 'cascade' | 'symmetry'>('default');

  const bringToFront = (productId: string) => {
    setSelectedId(productId);
    setZOrders((prev) => {
      const nextZ = Math.max(10, ...Object.values(prev)) + 1;
      return { ...prev, [productId]: nextZ };
    });
  };

  const applyPreset = (mode: 'default' | 'cascade' | 'symmetry') => {
    setPresetName(mode);
    setResetEpoch((e) => e + 1);
    const nextCoords: Record<string, { x: number; y: number }> = {};
    const nextRot: Record<string, number> = {};
    DEFAULT_STAGE_LAYOUT.forEach((item) => {
      if (mode === 'cascade') {
        const c = GALLERY_CASCADE_LAYOUT[item.productId];
        nextCoords[item.productId] = { x: c.x, y: c.y };
        nextRot[item.productId] = c.r;
      } else if (mode === 'symmetry') {
        const s = SYMMETRY_LAYOUT[item.productId];
        nextCoords[item.productId] = { x: s.x, y: s.y };
        nextRot[item.productId] = s.r;
      } else {
        nextCoords[item.productId] = { x: item.initialX, y: item.initialY };
        nextRot[item.productId] = item.initialRotate;
      }
    });
    setCoords(nextCoords);
    setRotations(nextRot);
  };

  const rotateSelected = (delta: number) => {
    setRotations((prev) => ({
      ...prev,
      [selectedId]: Math.max(-30, Math.min(30, (prev[selectedId] ?? 0) + delta)),
    }));
  };

  const selectedProduct = getProductById(selectedId);

  const handleQuickAdd = (productId: string) => {
    const product = getProductById(productId);
    if (!product) return;
    addToCart(product.id, 1, product.selectedDefaultFinish, false);
    setAddedFlash(product.id);
    window.setTimeout(() => setAddedFlash((cur) => (cur === product.id ? null : cur)), 1500);
  };

  return (
    <section id="curated-table" className="bg-[#F1EBDD] border-y border-[#DDD5C4] py-20 md:py-28 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#C9BFAA]">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#B49A68] mb-3 flex items-center gap-2">
              <Move className="w-3.5 h-3.5" strokeWidth={1.4} />
              Interactive Object Table
            </p>
            <h2 className="font-serif text-[38px] md:text-[52px] leading-[1.06] text-[#252522]">
              The Curated Table
            </h2>
            <p className="text-[13px] md:text-[14px] text-[#656058] mt-3 font-light max-w-xl leading-relaxed">
              Click and drag any studio plate freely across the plinth to compose your own pairing. Select an object to rotate its angle, inspect its craft, or add it directly to your bag.
            </p>
          </div>

          {/* Preset Layout Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'default', label: 'Editorial Mix' },
                { key: 'cascade', label: 'Gallery Cascade' },
                { key: 'symmetry', label: 'Symmetry' },
              ] as const
            ).map((preset) => (
              <button
                key={preset.key}
                type="button"
                onClick={() => applyPreset(preset.key)}
                className={`px-4 py-2 text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                  presetName === preset.key
                    ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                    : 'bg-[#F8F5EF]/70 text-[#252522] border-[#C9BFAA] hover:border-[#252522]'
                }`}
              >
                {preset.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => applyPreset('default')}
              title="Reset table positions"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#C9BFAA] bg-[#F8F5EF]/70 hover:bg-[#252522] hover:text-[#F8F5EF] text-[10px] tracking-[0.16em] uppercase transition-colors"
            >
              <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
              Reset
            </button>
          </div>
        </div>

        {/* Interactive Plinth Canvas */}
        <div
          ref={boundsRef}
          className="relative w-full h-[500px] sm:h-[560px] md:h-[600px] bg-[#F8F5EF] border border-[#C9BFAA] overflow-hidden select-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(180,154,104,0.22) 1px, transparent 0)',
            backgroundSize: '36px 36px',
          }}
        >
          {/* Architectural Background Watermark Type */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center"
          >
            <span className="font-serif text-[72px] sm:text-[116px] lg:text-[168px] leading-none tracking-[0.06em] text-[#DDD5C4]/55">
              ATELIER
            </span>
            <span className="text-[10px] tracking-[0.42em] uppercase text-[#B49A68]/70 mt-2">
              Harrow &amp; Vale · Composition Surface
            </span>
          </div>

          {/* Center Hairline Axes */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#DDD5C4]/70 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 left-0 right-0 h-[1px] bg-[#DDD5C4]/70 pointer-events-none"
          />

          {/* Draggable Studio Plates */}
          {DEFAULT_STAGE_LAYOUT.map((slot) => {
            const product = getProductById(slot.productId);
            if (!product) return null;
            const isSelected = selectedId === slot.productId;
            const pos = coords[slot.productId];
            const rot = rotations[slot.productId] ?? slot.initialRotate;
            const zIndex = zOrders[slot.productId] ?? slot.zBase;

            return (
              <motion.div
                key={`${slot.productId}-${resetEpoch}`}
                drag
                dragConstraints={boundsRef}
                dragElastic={0.08}
                dragMomentum={false}
                onPointerDown={() => bringToFront(slot.productId)}
                whileDrag={{ scale: 1.04 }}
                animate={{ rotate: rot }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                data-cursor="drag"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  zIndex,
                }}
                className={`absolute ${slot.widthClass} cursor-grab active:cursor-grabbing touch-none group`}
              >
                <div
                  className={`relative bg-[#FFFFFF] p-2 sm:p-2.5 border transition-shadow duration-300 ${
                    isSelected
                      ? 'border-[#263C32] shadow-[0_22px_50px_-18px_rgba(37,37,34,0.32)]'
                      : 'border-[#C9BFAA] shadow-[0_14px_30px_-16px_rgba(37,37,34,0.2)] hover:shadow-[0_18px_38px_-16px_rgba(37,37,34,0.26)]'
                  }`}
                >
                  {/* Brass selection corner ticks */}
                  {isSelected && (
                    <>
                      <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#B49A68]" />
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#B49A68]" />
                      <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#B49A68]" />
                      <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#B49A68]" />
                    </>
                  )}

                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#EDE6D7] pointer-events-none">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="pt-2.5 px-0.5 flex items-baseline justify-between gap-2 pointer-events-none">
                    <span className="text-[9px] tracking-[0.16em] uppercase text-[#858078] truncate">
                      {slot.labelTag}
                    </span>
                    <span className="text-[11px] text-[#252522] tabular-nums shrink-0">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Object Control Bar */}
        {selectedProduct && (
          <div className="mt-5 bg-[#FFFFFF] border border-[#C9BFAA] px-5 md:px-7 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-12 h-16 object-cover border border-[#DDD5C4] shrink-0 bg-[#EDE6D7]"
              />
              <div className="min-w-0">
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#B49A68]">
                  Selected Specimen · {selectedProduct.origin}
                </p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <Link
                    to={`/product/${selectedProduct.slug}`}
                    className="font-serif text-[23px] text-[#252522] hover:text-[#263C32] truncate"
                  >
                    {selectedProduct.name}
                  </Link>
                  <span className="text-[14px] text-[#656058] tabular-nums">
                    {formatCurrency(selectedProduct.price)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Rotation controls */}
              <div className="flex items-center border border-[#C9BFAA] h-10 bg-[#F8F5EF]">
                <button
                  type="button"
                  onClick={() => rotateSelected(-8)}
                  aria-label="Rotate selected object counter-clockwise"
                  className="w-9 h-full flex items-center justify-center hover:bg-[#EDE6D7] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.4} />
                </button>
                <span className="px-2.5 text-[11px] tabular-nums text-[#252522] min-w-[44px] text-center">
                  {rotations[selectedId] ?? 0}°
                </span>
                <button
                  type="button"
                  onClick={() => rotateSelected(8)}
                  aria-label="Rotate selected object clockwise"
                  className="w-9 h-full flex items-center justify-center hover:bg-[#EDE6D7] transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" strokeWidth={1.4} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => bringToFront(selectedId)}
                className="h-10 px-3.5 border border-[#C9BFAA] hover:border-[#252522] text-[10px] tracking-[0.16em] uppercase text-[#252522] inline-flex items-center gap-1.5 transition-colors"
              >
                <Layers className="w-3.5 h-3.5" strokeWidth={1.4} />
                Front
              </button>

              <button
                type="button"
                onClick={() => setQuickViewProductId(selectedProduct.id)}
                className="h-10 px-4 border border-[#C9BFAA] hover:border-[#252522] text-[10px] tracking-[0.16em] uppercase text-[#252522] inline-flex items-center gap-1.5 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" strokeWidth={1.4} />
                Inspect
              </button>

              <button
                type="button"
                onClick={() => handleQuickAdd(selectedProduct.id)}
                className="h-10 px-5 bg-[#252522] hover:bg-[#263C32] text-[#F8F5EF] text-[10px] tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                {addedFlash === selectedProduct.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#B49A68]" strokeWidth={1.7} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.4} />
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
