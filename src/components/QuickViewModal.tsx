import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  formatCurrency,
  getAvailabilityDotColor,
  getAvailabilityLabel,
} from '../utils/format';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProductId,
    setQuickViewProductId,
    getProductById,
  } = useStore();

  const product = quickViewProductId ? getProductById(quickViewProductId) : undefined;

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProductId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, setQuickViewProductId]);

  return (
    <AnimatePresence>
      {product && (
        <QuickViewInner
          key={product.id}
          product={product}
          onClose={() => setQuickViewProductId(null)}
        />
      )}
    </AnimatePresence>
  );
};

const QuickViewInner: React.FC<{
  product: NonNullable<ReturnType<ReturnType<typeof useStore>['getProductById']>>;
  onClose: () => void;
}> = ({ product, onClose }) => {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const [selectedFinish, setSelectedFinish] = useState(
    product.selectedDefaultFinish || product.finishes[0],
  );
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const saved = isWishlisted(product.id);

  return (
        <div className="fixed inset-0 z-[85] flex items-center justify-center p-4 md:p-6 no-print" role="dialog" aria-modal="true" aria-label={product.name}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#252522]/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl rounded-[28px] overflow-hidden bg-[#FFFFFF] border border-[#E4E0F0] grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto shadow-[0_40px_90px_-28px_rgba(23,22,41,0.45)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#F8F5EF]/90 border border-[#C9BFAA] flex items-center justify-center text-[#252522] hover:bg-[#252522] hover:text-[#F8F5EF] transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.4} />
            </button>

            <div className="md:col-span-6 bg-[#EDE6D7] flex flex-col">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={product.images[activeImage] ?? product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2 p-3 bg-[#F1EBDD] border-t border-[#DDD5C4]">
                  {product.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`w-14 h-16 overflow-hidden border transition-colors ${
                        activeImage === i ? 'border-[#263C32]' : 'border-[#DDD5C4] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#B49A68]">
                  {product.collectionLabel}
                </p>
                <h2 className="font-serif text-[32px] leading-[1.1] text-[#252522] mt-2">
                  {product.name}
                </h2>
                <div className="flex items-center gap-4 mt-3">
                  <span className="text-[18px] text-[#252522] tabular-nums">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] text-[#656058]">
                    <span className={`w-1.5 h-1.5 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
                    {getAvailabilityLabel(product.availability, product.stock)}
                  </span>
                </div>

                <p className="text-[13px] text-[#656058] leading-relaxed mt-5 font-light">
                  {product.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#DDD5C4]">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-3">
                    Finish — <span className="text-[#252522]">{selectedFinish}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.finishes.map((finish) => (
                      <button
                        key={finish}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`px-3.5 py-2 text-[11px] tracking-[0.06em] border transition-colors ${
                          selectedFinish === finish
                            ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                            : 'bg-transparent text-[#252522] border-[#C9BFAA] hover:border-[#252522]'
                        }`}
                      >
                        {finish}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center border border-[#C9BFAA] h-12 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-10 h-full flex items-center justify-center hover:bg-[#F1EBDD]"
                    >
                      <Minus className="w-3.5 h-3.5" strokeWidth={1.4} />
                    </button>
                    <span className="w-9 text-center text-[13px] tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                      className="w-10 h-full flex items-center justify-center hover:bg-[#F1EBDD]"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.4} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product.id, qty, selectedFinish, true);
                      onClose();
                    }}
                    className="flex-1 h-12 bg-[#252522] hover:bg-[#263C32] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
                  >
                    Add to Bag
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Save to wishlist"
                    className={`w-12 h-12 border flex items-center justify-center transition-colors shrink-0 ${
                      saved
                        ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                        : 'border-[#C9BFAA] text-[#252522] hover:border-[#252522]'
                    }`}
                  >
                    <Heart className="w-4 h-4" strokeWidth={1.4} fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DDD5C4] flex items-center justify-between text-[11px]">
                <span className="text-[#858078] tracking-[0.06em]">
                  Origin: {product.origin}
                </span>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#252522] hover:text-[#263C32]"
                >
                  Full Details
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
  );
};
