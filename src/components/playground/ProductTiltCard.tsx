import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Check, Star } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import {
  formatCurrency,
  getAvailabilityDotColor,
  getAvailabilityLabel,
  getDiscountPercent,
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
  const rotateY = useTransform(sx, [-1, 1], [-5.5, 5.5]);
  const rotateX = useTransform(sy, [-1, 1], [4.5, -4.5]);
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
  const discount = getDiscountPercent(product.price, product.compareAtPrice);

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
      : product.badge === 'Top Deal' || product.badge === 'New Launch'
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
        className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[22px] bg-[#F5F2FF] border border-[#E4E0F0] group-hover:border-[#8B5CF6]/60 group-hover:shadow-[0_26px_55px_-22px_rgba(66,99,255,0.34)] transition-shadow duration-500 will-change-transform"
      >
        <Link
          to={`/product/${product.slug}`}
          draggable={false}
          className="block w-full h-full relative select-none"
          aria-label={`View ${product.brand} ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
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
              alt={`${product.brand} ${product.name} alternate view`}
              loading="lazy"
              draggable={false}
              className={`w-full h-full object-cover select-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'opacity-100 scale-[1.04]' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Cursor specular glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Badge + Discount pills */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none max-w-[72%]">
          {product.badge && (
            <span
              className={`px-2.5 py-1 rounded-full text-[9px] font-bold tracking-[0.12em] uppercase shadow-sm ${badgeTone}`}
            >
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#171629] text-[#C5F85C] text-[9px] font-bold tracking-[0.1em] uppercase shadow-sm tabular-nums">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md ${
            saved
              ? 'bg-[#FF4FA3] text-[#FFFFFF] shadow-[0_8px_20px_rgba(255,79,163,0.45)]'
              : 'bg-[#FFFFFF]/90 text-[#171629] hover:bg-[#171629] hover:text-[#FFFFFF]'
          }`}
        >
          <Heart className="w-4 h-4" strokeWidth={1.8} fill={saved ? 'currentColor' : 'none'} />
        </motion.button>

        {/* Quick View overlay button on hover */}
        <button
          type="button"
          onClick={() => setQuickViewProductId(product.id)}
          className={`absolute bottom-3 left-3 right-3 h-9 rounded-full glass-light text-[#171629] hover:bg-[#FFFFFF] text-[10px] font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          } focus-visible:opacity-100 focus-visible:translate-y-0`}
        >
          <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
          Quick Specs View
        </button>
      </motion.div>

      <div className="pt-3.5 px-1 flex flex-col gap-1.5 flex-1">
        {/* Brand + Rating */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#4263FF] truncate">
            {product.brand}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#171629] tabular-nums shrink-0">
            <Star className="w-3 h-3 text-[#FF4FA3]" fill="#FF4FA3" strokeWidth={0} />
            {product.rating.toFixed(1)}
            <span className="text-[#858078] font-normal text-[10px]">({product.reviewCount})</span>
          </span>
        </div>

        {/* Name */}
        <Link
          to={`/product/${product.slug}`}
          className="font-display text-[17px] font-semibold leading-snug text-[#171629] hover:text-[#4263FF] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        {/* Short Tech Subtitle */}
        <p className="text-[11px] text-[#5C5975] line-clamp-1">{product.subtitle}</p>

        {/* Price INR + MRP + Availability */}
        <div className="pt-1 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-display text-[18px] font-bold text-[#171629] tabular-nums">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[12px] text-[#858078] line-through tabular-nums">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-[#5C5975] shrink-0">
            <span className={`w-1.5 h-1.5 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
            {getAvailabilityLabel(product.availability, product.stock)}
          </span>
        </div>

        {/* Persistent Add-to-Cart Button */}
        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAdd}
          className={`mt-2 h-10 w-full rounded-full text-[11px] font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-1.5 transition-all ${
            justAdded
              ? 'bg-[#C5F85C] text-[#171629]'
              : outOfStock
                ? 'bg-[#E4E0F0] text-[#858078]'
                : 'bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
              Added to Bag!
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
              {outOfStock ? 'Out of Stock' : 'Add to Cart'}
            </>
          )}
        </button>
      </div>
    </article>
  );
};
