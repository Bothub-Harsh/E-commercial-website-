import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import {
  formatCurrency,
  getAvailabilityDotColor,
  getAvailabilityLabel,
} from '../../utils/format';

interface ProductTiltCardProps {
  product: Product;
}

export const ProductTiltCard: React.FC<ProductTiltCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist, setQuickViewProductId, addToCart } = useStore();
  const [hovered, setHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 220, damping: 22 });
  const sy = useSpring(py, { stiffness: 220, damping: 22 });
  const rotateY = useTransform(sx, [-1, 1], [-6, 6]);
  const rotateX = useTransform(sy, [-1, 1], [5, -5]);
  const sheenX = useTransform(sx, [-1, 1], ['0%', '100%']);
  const sheenY = useTransform(sy, [-1, 1], ['0%', '100%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(197,248,92,0.28) 0%, rgba(139,92,246,0.14) 36%, transparent 64%)`,
  );

  const saved = isWishlisted(product.id);
  const hasAlt = product.images.length > 1;
  const outOfStock = product.availability === 'out_of_stock' && product.stock <= 0;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handleLeave = () => {
    setHovered(false);
    px.set(0);
    py.set(0);
  };

  const handleAdd = () => {
    addToCart(product.id, 1, product.selectedDefaultFinish);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const badgeTone =
    product.badge === 'Best Seller'
      ? 'bg-[#C5F85C] text-[#171629]'
      : product.badge === 'New Arrival'
        ? 'bg-[#FF4FA3] text-[#FFFFFF]'
        : 'bg-[#4263FF] text-[#FFFFFF]';

  return (
    <article
      className="group flex flex-col"
      style={{ perspective: 1000 }}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] bg-[#F5F2FF] border border-[#E4E0F0] group-hover:border-[#8B5CF6]/60 group-hover:shadow-[0_26px_55px_-22px_rgba(66,99,255,0.34)] transition-shadow duration-500 will-change-transform"
      >
        <Link
          to={`/product/${product.slug}`}
          data-cursor="view"
          draggable={false}
          className="block w-full h-full relative select-none"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            draggable={false}
            className={`w-full h-full object-cover select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hovered && hasAlt
                ? 'opacity-0 scale-[1.06]'
                : hovered
                  ? 'scale-[1.06]'
                  : 'opacity-100 scale-100'
            }`}
          />
          {hasAlt && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              loading="lazy"
              draggable={false}
              className={`w-full h-full object-cover select-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'opacity-100 scale-[1.04]' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Cursor specular gradient glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Floating pill badge */}
        {product.badge && (
          <span
            className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[9px] font-bold tracking-[0.14em] uppercase shadow-sm pointer-events-none ${badgeTone}`}
          >
            {product.badge}
          </span>
        )}

        {/* Animated wishlist button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
            saved
              ? 'bg-[#FF4FA3] text-[#FFFFFF] shadow-[0_8px_20px_rgba(255,79,163,0.45)]'
              : 'bg-[#FFFFFF]/88 text-[#171629] hover:bg-[#171629] hover:text-[#FFFFFF]'
          }`}
        >
          <Heart className="w-4 h-4" strokeWidth={1.8} fill={saved ? 'currentColor' : 'none'} />
        </motion.button>

        {/* Floating bottom pill controls */}
        <div
          className={`absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          } focus-within:opacity-100 focus-within:translate-y-0 focus-within:pointer-events-auto`}
        >
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            className="flex-1 h-10 rounded-full glass-light text-[#171629] hover:bg-[#FFFFFF] text-[10px] font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
            Quick View
          </button>
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAdd}
            className={`flex-1 h-10 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 transition-all ${
              justAdded
                ? 'bg-[#C5F85C] text-[#171629]'
                : outOfStock
                  ? 'bg-[#858078] text-[#FFFFFF]'
                  : 'bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                Added!
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
                {outOfStock ? 'Waitlist' : 'Add'}
              </>
            )}
          </button>
        </div>
      </motion.div>

      <div className="pt-4 px-1 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#8B5CF6] truncate">
            {product.collectionLabel}
          </span>
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#5C5975] shrink-0">
            <span className={`w-1.5 h-1.5 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
            {getAvailabilityLabel(product.availability, product.stock)}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <Link
            to={`/product/${product.slug}`}
            className="font-display text-[18px] font-semibold leading-snug text-[#171629] hover:text-[#4263FF] transition-colors"
          >
            {product.name}
          </Link>
          <span className="font-display text-[16px] font-bold text-[#171629] tabular-nums shrink-0">
            {formatCurrency(product.price)}
          </span>
        </div>

        <p className="text-[12px] text-[#5C5975] line-clamp-1 font-normal">
          {product.subtitle}
        </p>
      </div>
    </article>
  );
};
