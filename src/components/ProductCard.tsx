import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '../types';
import { useStore } from '../context/StoreContext';
import {
  formatCurrency,
  getAvailabilityDotColor,
  getAvailabilityLabel,
} from '../utils/format';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist, setQuickViewProductId, addToCart } = useStore();
  const [hovered, setHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 220, damping: 24 });
  const sy = useSpring(py, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(sx, [-1, 1], [-4, 4]);
  const rotateX = useTransform(sy, [-1, 1], [3.5, -3.5]);
  const sheenX = useTransform(sx, [-1, 1], ['0%', '100%']);
  const sheenY = useTransform(sy, [-1, 1], ['0%', '100%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,250,240,0.42) 0%, transparent 55%)`,
  );

  const saved = isWishlisted(product.id);
  const hasAltImage = product.images.length > 1;
  const outOfStock =
    product.availability === 'out_of_stock' && product.stock <= 0;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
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

  return (
    <article
      className="group flex flex-col"
      style={{ perspective: 900 }}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE6D7] border border-[#DDD5C4]/80 group-hover:border-[#B49A68]/70 transition-colors will-change-transform"
      >
        <Link
          to={`/product/${product.slug}`}
          data-cursor="view"
          className="block w-full h-full relative"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hovered && hasAltImage
                ? 'opacity-0 scale-[1.04]'
                : hovered
                  ? 'scale-[1.05]'
                  : 'opacity-100 scale-100'
            }`}
          />
          {hasAltImage && (
            <img
              src={product.images[1]}
              alt={`${product.name} — editorial view`}
              loading="lazy"
              className={`w-full h-full object-cover absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Subtle pointer specular sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-soft-light ${
            hovered ? 'opacity-80' : 'opacity-0'
          }`}
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase border pointer-events-none ${
              product.badge === 'Best Seller'
                ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                : product.badge === 'New Arrival'
                  ? 'bg-[#F8F5EF]/95 text-[#252522] border-[#C9BFAA]'
                  : 'bg-[#252522]/90 text-[#F1EBDD] border-[#252522]'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center border transition-all duration-300 ${
            saved
              ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
              : 'bg-[#F8F5EF]/92 text-[#252522] border-[#C9BFAA]/80 hover:bg-[#252522] hover:text-[#F8F5EF] hover:border-[#252522]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
        </button>

        {/* Hover action strip */}
        <div
          className={`absolute inset-x-0 bottom-0 p-3 flex gap-2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          } focus-within:opacity-100 focus-within:translate-y-0 focus-within:pointer-events-auto`}
        >
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            className="flex-1 h-10 bg-[#F8F5EF]/96 hover:bg-[#FFFFFF] text-[#252522] border border-[#C9BFAA] text-[10px] tracking-[0.15em] uppercase flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.4} />
            Quick View
          </button>
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAdd}
            className={`flex-1 h-10 text-[#F8F5EF] text-[10px] tracking-[0.15em] uppercase flex items-center justify-center gap-1.5 transition-colors ${
              justAdded
                ? 'bg-[#263C32]'
                : outOfStock
                  ? 'bg-[#858078]'
                  : 'bg-[#252522] hover:bg-[#263C32]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#B49A68]" strokeWidth={1.8} />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.4} />
                {outOfStock ? 'Waitlist' : 'Add'}
              </>
            )}
          </button>
        </div>
      </motion.div>

      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] tracking-[0.15em] uppercase text-[#656058] truncate">
            {product.collectionLabel}
          </span>
          <span className="flex items-center gap-1.5 text-[10px] tracking-[0.06em] text-[#656058] shrink-0">
            <span className={`w-1.5 h-1.5 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
            {getAvailabilityLabel(product.availability, product.stock)}
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-[20px] leading-[1.2] text-[#252522] hover:text-[#263C32] transition-colors"
          >
            {product.name}
          </Link>
          <span className="text-[13px] text-[#252522] tabular-nums shrink-0 font-normal">
            {formatCurrency(product.price)}
          </span>
        </div>

        <p className="text-[12px] text-[#656058] leading-relaxed line-clamp-1 font-light">
          {product.subtitle}
        </p>
      </div>
    </article>
  );
};
