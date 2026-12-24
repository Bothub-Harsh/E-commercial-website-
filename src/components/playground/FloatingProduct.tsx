import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, GripHorizontal } from 'lucide-react';
import type { Product } from '../../types';
import { formatCurrency } from '../../utils/format';

interface FloatingProductProps {
  product: Product;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
  baseRotate?: number;
  badgeColor?: 'lime' | 'pink' | 'blue';
  dragConstraints?: React.RefObject<Element | null>;
  onDragMoved?: () => void;
  resetSignal?: number;
}

export const FloatingProduct: React.FC<FloatingProductProps> = ({
  product,
  className = '',
  amplitude = 10,
  duration = 6,
  delay = 0,
  baseRotate = 0,
  badgeColor = 'lime',
  dragConstraints,
  onDragMoved,
  resetSignal = 0,
}) => {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const wasDraggedRef = useRef(false);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);

  const badgeClasses =
    badgeColor === 'pink'
      ? 'bg-[#FF4FA3] text-[#FFFFFF]'
      : badgeColor === 'blue'
        ? 'bg-[#4263FF] text-[#FFFFFF]'
        : 'bg-[#C5F85C] text-[#171629]';

  const isDraggable = Boolean(dragConstraints);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
    wasDraggedRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!pointerDownPosRef.current) return;
    const dx = Math.abs(e.clientX - pointerDownPosRef.current.x);
    const dy = Math.abs(e.clientY - pointerDownPosRef.current.y);
    if (dx > 6 || dy > 6) {
      wasDraggedRef.current = true;
    }
    pointerDownPosRef.current = null;
  };

  const handleOpenProduct = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    navigate(`/product/${product.slug}`);
  };

  return (
    <motion.div
      key={resetSignal}
      drag={isDraggable}
      dragConstraints={dragConstraints}
      dragElastic={0.12}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onDragStart={() => {
        wasDraggedRef.current = true;
        setIsDragging(true);
        onDragMoved?.();
      }}
      onDragEnd={() => {
        setIsDragging(false);
        // Keep the drag flag briefly so the click event after mouseup does not navigate
        window.setTimeout(() => {
          wasDraggedRef.current = false;
        }, 120);
      }}
      animate={
        isDragging
          ? { scale: 1.07, rotate: 0 }
          : {
              y: [0, -amplitude, 0, amplitude * 0.65, 0],
              rotate: [baseRotate, baseRotate + 1.5, baseRotate, baseRotate - 1.3, baseRotate],
            }
      }
      transition={
        isDragging
          ? { type: 'spring', stiffness: 320, damping: 24 }
          : {
              duration,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
      whileHover={isDragging ? undefined : { scale: 1.04 }}
      data-cursor={isDraggable ? 'drag' : 'view'}
      style={{ zIndex: isDragging ? 45 : undefined }}
      className={`will-change-transform select-none ${
        isDraggable ? 'cursor-grab active:cursor-grabbing touch-none' : ''
      } ${className}`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleOpenProduct}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate(`/product/${product.slug}`);
          }
        }}
        className={`block rounded-[22px] p-2.5 glass-dark transition-all group ${
          isDragging
            ? 'border-[#C5F85C] shadow-[0_32px_75px_-16px_rgba(197,248,92,0.38),0_20px_50px_-16px_rgba(0,0,0,0.75)]'
            : 'shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] hover:border-[#C5F85C]/75'
        }`}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[15px] bg-[#E9E2FF] pointer-events-none">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            draggable={false}
            className="w-full h-full object-cover select-none group-hover:scale-105 transition-transform duration-500"
          />
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-[0.12em] uppercase ${badgeClasses}`}
          >
            {product.collectionLabel.split(' ')[0]}
          </span>
          {isDraggable && (
            <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#171629]/75 backdrop-blur-sm border border-[#E9E2FF]/25 flex items-center justify-center text-[#C5F85C]">
              <GripHorizontal className="w-3.5 h-3.5" strokeWidth={1.8} />
            </span>
          )}
        </div>
        <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-2 text-[#FFFFFF]">
          <p className="font-display text-[13px] font-medium truncate">{product.name}</p>
          <div className="flex items-center gap-1 shrink-0">
            <span className="text-[12px] font-semibold text-[#C5F85C] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            <ArrowUpRight className="w-3 h-3 text-[#E9E2FF]/65 group-hover:text-[#C5F85C] transition-colors" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
