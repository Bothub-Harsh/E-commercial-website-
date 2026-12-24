import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveHorizontal } from 'lucide-react';

const COMPARISONS = [
  {
    id: 'vase',
    title: 'Alder Fluted Stoneware Vase',
    slug: 'alder-fluted-stoneware-vase',
    leftLabel: 'Studio Plinth Study',
    rightLabel: 'In Situ · Limewash Wall',
    leftSrc: '/images/prod-vase.jpg',
    rightSrc: '/images/hero-main.jpg',
    caption:
      'Slide to compare our raw studio photograph on cream plaster against the piece placed inside a sunlit architectural setting.',
  },
  {
    id: 'lamp',
    title: 'Mercer Burnished Brass Lamp',
    slug: 'mercer-burnished-brass-table-lamp',
    leftLabel: 'Studio Plinth Study',
    rightLabel: 'In Situ · Reading Room',
    leftSrc: '/images/prod-lamp.jpg',
    rightSrc: '/images/editorial-living.jpg',
    caption:
      'Explore how unlacquered brass and pleated Belgian linen shift from neutral gallery lighting into warm afternoon living spaces.',
  },
];

export const ImageComparisonSlider: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const item = COMPARISONS[activeIdx];

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#DDD5C4]">
        <div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
            Perspective Comparison
          </p>
          <h2 className="font-serif text-[38px] md:text-[50px] leading-[1.06] text-[#252522]">
            From Plinth to Living Space
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {COMPARISONS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setPosition(50);
              }}
              className={`px-4 py-2 text-[10px] tracking-[0.16em] uppercase border transition-colors ${
                activeIdx === idx
                  ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                  : 'border-[#C9BFAA] text-[#252522] hover:border-[#252522]'
              }`}
            >
              {c.id === 'vase' ? 'Alder Vase' : 'Mercer Lamp'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            data-cursor="compare"
            className="relative aspect-[16/10] w-full overflow-hidden border border-[#C9BFAA] bg-[#EDE6D7] select-none touch-none cursor-ew-resize"
          >
            {/* Right (In Situ) Base Layer */}
            <img
              src={item.rightSrc}
              alt={`${item.title} — ${item.rightLabel}`}
              draggable={false}
              className="w-full h-full object-cover pointer-events-none"
            />

            {/* Left (Studio Plinth) Clipped Layer */}
            <div
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              className="absolute inset-0 pointer-events-none"
            >
              <img
                src={item.leftSrc}
                alt={`${item.title} — ${item.leftLabel}`}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Subtle Corner Labels */}
            <span className="absolute top-4 left-4 bg-[#F8F5EF]/92 px-3 py-1 text-[9px] tracking-[0.18em] uppercase text-[#252522] border border-[#C9BFAA] pointer-events-none">
              {item.leftLabel}
            </span>
            <span className="absolute top-4 right-4 bg-[#252522]/88 px-3 py-1 text-[9px] tracking-[0.18em] uppercase text-[#F8F5EF] border border-[#B49A68]/50 pointer-events-none">
              {item.rightLabel}
            </span>

            {/* Vertical Divider & Accessible Brass Handle */}
            <div
              style={{ left: `${position}%` }}
              className="absolute inset-y-0 w-[1.5px] bg-[#B49A68] pointer-events-none"
            >
              <div
                role="slider"
                tabIndex={0}
                aria-label="Compare studio view and in-room view"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 5));
                  if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 5));
                }}
                className="pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#263C32] border border-[#B49A68] text-[#F8F5EF] flex items-center justify-center shadow-[0_8px_24px_rgba(37,37,34,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF]"
              >
                <MoveHorizontal className="w-4 h-4 text-[#E9DFC9]" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#B49A68]">
            Side-by-Side Study
          </p>
          <h3 className="font-serif text-[34px] leading-[1.1] text-[#252522]">
            {item.title}
          </h3>
          <p className="text-[14px] text-[#656058] leading-[1.8] font-light">
            {item.caption}
          </p>
          <div className="pt-2 flex items-center gap-4 text-[11px] text-[#858078] tabular-nums">
            <span>Plinth {Math.round(position)}%</span>
            <span className="h-3 w-[1px] bg-[#C9BFAA]" />
            <span>Interior {Math.round(100 - position)}%</span>
          </div>
          <Link
            to={`/product/${item.slug}`}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32] border-b border-[#252522]/40 pb-1 pt-2"
          >
            Open Full Product Study
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
          </Link>
        </div>
      </div>
    </section>
  );
};
