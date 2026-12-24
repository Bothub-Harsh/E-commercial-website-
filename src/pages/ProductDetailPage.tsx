import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Minus,
  Plus,
  Star,
  ChevronDown,
  ZoomIn,
  ZoomOut,
  X,
  Check,
  Truck,
  ShieldCheck,
  RotateCcw,
  Maximize2,
} from 'lucide-react';
import { MagneticButton } from '../components/showroom/MagneticButton';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import {
  computeAverageRating,
  formatCurrency,
  formatDate,
  getAvailabilityDotColor,
  getAvailabilityLabel,
} from '../utils/format';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { getProductBySlug } = useStore();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-28 text-center">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#B49A68] mb-3">
          Archive Lookup
        </p>
        <h1 className="font-serif text-[44px] text-[#252522]">Object Not Found</h1>
        <p className="text-[14px] text-[#656058] mt-3 font-light">
          This piece may have been retired from the current seasonal edition.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block px-8 py-4 bg-[#252522] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase hover:bg-[#263C32]"
        >
          Browse All Objects
        </Link>
      </div>
    );
  }

  return <ProductDetailContent key={product.id} product={product} />;
};

const ProductDetailContent: React.FC<{
  product: NonNullable<ReturnType<ReturnType<typeof useStore>['getProductBySlug']>>;
}> = ({ product }) => {
  const {
    products,
    addToCart,
    isWishlisted,
    toggleWishlist,
    addProductReview,
    settings,
  } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(
    product.selectedDefaultFinish || product.finishes[0],
  );
  const [quantity, setQuantity] = useState(1);
  const [zoomScale, setZoomScale] = useState<1 | 1.8 | 2.4>(1);
  const [dragKey, setDragKey] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>('specs');

  // Review form state
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerLocation, setReviewerLocation] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const relatedProducts = useMemo(() => {
    const sameCol = products.filter(
      (p) => p.collection === product.collection && p.id !== product.id,
    );
    const others = products.filter(
      (p) => p.collection !== product.collection && p.id !== product.id,
    );
    return [...sameCol, ...others].slice(0, 4);
  }, [products, product]);

  const saved = isWishlisted(product.id);
  const avgRating = computeAverageRating(product.reviews);
  const outOfStock =
    product.availability === 'out_of_stock' && product.stock <= 0;

  const cycleZoom = () => {
    setZoomScale((prev) => {
      const next = prev === 1 ? 1.8 : prev === 1.8 ? 2.4 : 1;
      if (next === 1) setDragKey((k) => k + 1);
      return next;
    });
  };

  const handleAddToBag = () => {
    addToCart(product.id, quantity, selectedFinish, true);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;
    addProductReview(product.id, {
      author: reviewerName.trim(),
      location: reviewerLocation.trim() || 'Verified Client',
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      rating: reviewRating,
    });
    setReviewerName('');
    setReviewerLocation('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewFormOpen(false);
  };

  const accordions = [
    {
      id: 'specs',
      title: 'Specifications & Dimensions',
      content: (
        <dl className="divide-y divide-[#DDD5C4]/80 text-[13px]">
          {product.specs.map((spec) => (
            <div key={spec.label} className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#656058] font-light">{spec.label}</dt>
              <dd className="text-[#252522] text-right">{spec.value}</dd>
            </div>
          ))}
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#656058] font-light">SKU</dt>
            <dd className="text-[#252522] tabular-nums">{product.sku}</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#656058] font-light">Origin</dt>
            <dd className="text-[#252522]">{product.origin}</dd>
          </div>
        </dl>
      ),
    },
    {
      id: 'care',
      title: 'Materials & Care',
      content: (
        <p className="text-[13px] text-[#656058] leading-[1.8] font-light">
          {product.care}
        </p>
      ),
    },
    {
      id: 'shipping',
      title: 'Delivery & Studio Reservation',
      content: (
        <div className="text-[13px] text-[#656058] leading-[1.8] font-light space-y-2">
          <p>
            Complimentary white-glove courier shipping applies automatically to orders over{' '}
            <span className="text-[#252522]">{formatCurrency(settings.complimentaryShippingThreshold)}</span>.
            Standard tracked courier service is {formatCurrency(settings.standardShippingFee)}.
          </p>
          <p>
            All pieces are packed without plastic in cotton twill dust bags and archival fluted paperboard. Orders may be reserved online without payment details.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#F8F5EF]">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pt-8 pb-6">
        <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-[#858078] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#252522]">Home</Link>
          <span>/</span>
          <Link to={`/collections/${product.collection}`} className="hover:text-[#252522]">
            {product.collectionLabel}
          </Link>
          <span>/</span>
          <span className="text-[#252522]">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery with Thumbnails + Zoom */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 sm:w-20 shrink-0 overflow-x-auto sm:overflow-visible">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => {
                    setActiveImage(i);
                    setZoomScale(1);
                    setDragKey((k) => k + 1);
                  }}
                  aria-label={`View image ${i + 1}`}
                  className={`relative aspect-[3/4] w-16 sm:w-full shrink-0 overflow-hidden bg-[#EDE6D7] border transition-colors ${
                    activeImage === i
                      ? 'border-[#263C32]'
                      : 'border-[#DDD5C4] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Primary Interactive Zoom & Drag-to-Pan Stage */}
            <div className="flex-1">
              <div
                data-cursor={zoomScale > 1 ? 'drag' : 'explore'}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#EDE6D7] border border-[#DDD5C4] group"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeImage}-${dragKey}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    drag={zoomScale > 1}
                    dragConstraints={{ left: -260, right: 260, top: -320, bottom: 320 }}
                    dragElastic={0.08}
                    className={`w-full h-full ${
                      zoomScale > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : 'cursor-zoom-in'
                    }`}
                    onDoubleClick={cycleZoom}
                  >
                    <motion.img
                      src={product.images[activeImage] ?? product.images[0]}
                      alt={product.name}
                      draggable={false}
                      animate={{ scale: zoomScale }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#263C32] text-[#F8F5EF] text-[10px] tracking-[0.16em] uppercase pointer-events-none">
                    {product.badge}
                  </span>
                )}

                <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
                  <button
                    type="button"
                    onClick={cycleZoom}
                    aria-label={zoomScale > 1 ? 'Cycle zoom level' : 'Zoom in image'}
                    className="h-10 px-3 bg-[#F8F5EF]/94 border border-[#C9BFAA] flex items-center gap-1.5 text-[#252522] hover:bg-[#FFFFFF] text-[10px] tracking-[0.14em] uppercase transition-colors"
                  >
                    {zoomScale >= 2.4 ? (
                      <ZoomOut className="w-3.5 h-3.5" strokeWidth={1.4} />
                    ) : (
                      <ZoomIn className="w-3.5 h-3.5" strokeWidth={1.4} />
                    )}
                    <span className="tabular-nums">{zoomScale.toFixed(1)}×</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen image view"
                    className="w-10 h-10 bg-[#F8F5EF]/94 border border-[#C9BFAA] flex items-center justify-center text-[#252522] hover:bg-[#FFFFFF] transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-[#858078] mt-3 tracking-[0.06em]">
                {zoomScale > 1
                  ? 'Drag image smoothly to pan across surface details · Tap zoom button to reset'
                  : 'Double-click or use zoom control to inspect craft details · Drag when zoomed'}
              </p>
            </div>
          </div>

          {/* Right: Sticky Product Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-[132px] space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <Link
                  to={`/collections/${product.collection}`}
                  className="text-[10px] tracking-[0.24em] uppercase text-[#B49A68] hover:text-[#263C32]"
                >
                  {product.collectionLabel}
                </Link>
                {product.reviews.length > 0 && (
                  <a
                    href="#reviews"
                    className="flex items-center gap-1.5 text-[11px] text-[#656058] hover:text-[#252522]"
                  >
                    <Star className="w-3.5 h-3.5 text-[#B49A68]" fill="#B49A68" strokeWidth={1} />
                    <span className="tabular-nums text-[#252522]">{avgRating.toFixed(1)}</span>
                    <span>({product.reviews.length})</span>
                  </a>
                )}
              </div>

              <h1 className="font-serif text-[38px] md:text-[46px] leading-[1.08] text-[#252522] mt-2.5">
                {product.name}
              </h1>
              <p className="text-[14px] text-[#656058] font-light mt-2">
                {product.subtitle}
              </p>

              <div className="mt-5 flex items-baseline gap-5">
                <span className="font-serif text-[32px] text-[#252522] tabular-nums leading-none">
                  {formatCurrency(product.price)}
                </span>
                <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.1em] uppercase text-[#656058]">
                  <span className={`w-2 h-2 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
                  {getAvailabilityLabel(product.availability, product.stock)}
                </span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#DDD5C4]">
              <p className="text-[14px] leading-[1.8] text-[#3B3A35] font-light">
                {product.description}
              </p>
              <p className="font-serif italic text-[19px] leading-[1.45] text-[#656058] mt-4">
                {product.editorialNote}
              </p>
            </div>

            {/* Finish Selector */}
            <div className="pt-4">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#656058] mb-3">
                Finish — <span className="text-[#252522]">{selectedFinish}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.finishes.map((finish) => {
                  const active = selectedFinish === finish;
                  return (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      aria-pressed={active}
                      className={`px-4 py-2.5 text-[12px] tracking-[0.04em] border transition-colors ${
                        active
                          ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                          : 'bg-[#FFFFFF]/50 text-[#252522] border-[#C9BFAA] hover:border-[#252522]'
                      }`}
                    >
                      {finish}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between border border-[#C9BFAA] h-[52px] sm:w-32 bg-[#FFFFFF]/60 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center text-[#252522] hover:bg-[#F1EBDD] transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <span className="text-[13px] tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(
                        product.availability === 'made_to_order' ? 10 : Math.max(1, product.stock),
                        q + 1,
                      ),
                    )
                  }
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center text-[#252522] hover:bg-[#F1EBDD] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <MagneticButton className="flex-1">
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToBag}
                  className={`w-full h-[52px] text-[#F8F5EF] text-[11px] tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 ${
                    addedFeedback
                      ? 'bg-[#263C32]'
                      : outOfStock
                        ? 'bg-[#858078]'
                        : 'bg-[#252522] hover:bg-[#263C32]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#B49A68]" strokeWidth={1.7} />
                      Added to Bag
                    </>
                  ) : outOfStock ? (
                    'Currently Unavailable'
                  ) : (
                    `Add to Bag — ${formatCurrency(product.price * quantity)}`
                  )}
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={saved}
                className={`h-[52px] sm:w-[52px] border flex items-center justify-center gap-2 transition-colors shrink-0 ${
                  saved
                    ? 'bg-[#263C32] text-[#F8F5EF] border-[#263C32]'
                    : 'bg-transparent text-[#252522] border-[#C9BFAA] hover:border-[#252522]'
                }`}
              >
                <Heart className="w-4 h-4" strokeWidth={1.4} fill={saved ? 'currentColor' : 'none'} />
                <span className="sm:hidden text-[11px] tracking-[0.16em] uppercase">
                  {saved ? 'Saved' : 'Save'}
                </span>
              </button>
            </div>

            {/* Subtle Service Promises */}
            <div className="grid grid-cols-3 gap-3 py-5 border-y border-[#DDD5C4] text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#263C32]" strokeWidth={1.3} />
                <span className="text-[10px] tracking-[0.12em] uppercase text-[#656058]">
                  Free Over $350
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5 border-x border-[#DDD5C4]">
                <ShieldCheck className="w-4 h-4 text-[#263C32]" strokeWidth={1.3} />
                <span className="text-[10px] tracking-[0.12em] uppercase text-[#656058]">
                  Heirloom Quality
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-[#263C32]" strokeWidth={1.3} />
                <span className="text-[10px] tracking-[0.12em] uppercase text-[#656058]">
                  30-Day Returns
                </span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[#DDD5C4] border-b border-[#DDD5C4]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-left text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#656058] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.4}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="bg-[#F1EBDD] border-y border-[#DDD5C4] py-20">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C9BFAA]">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
                Client Notes
              </p>
              <h2 className="font-serif text-[36px] md:text-[42px] text-[#252522]">
                Reviews &amp; Impressions
              </h2>
              {product.reviews.length > 0 && (
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 text-[#B49A68]"
                        fill={i < Math.round(avgRating) ? '#B49A68' : 'none'}
                        strokeWidth={1.2}
                      />
                    ))}
                  </div>
                  <span className="text-[13px] text-[#252522] tabular-nums">
                    {avgRating.toFixed(1)} average from {product.reviews.length}{' '}
                    {product.reviews.length === 1 ? 'review' : 'reviews'}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setReviewFormOpen((o) => !o)}
              className="px-6 py-3 border border-[#252522] text-[#252522] hover:bg-[#252522] hover:text-[#F8F5EF] text-[10px] tracking-[0.18em] uppercase transition-colors self-start md:self-auto"
            >
              {reviewFormOpen ? 'Cancel' : 'Write a Reflection'}
            </button>
          </div>

          <AnimatePresence>
            {reviewFormOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleReviewSubmit}
                className="overflow-hidden border-b border-[#C9BFAA]"
              >
                <div className="py-8 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl">
                  <div>
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-2">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder="e.g. Clara Beaumont"
                      className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#263C32] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-2">
                      City / Location
                    </label>
                    <input
                      type="text"
                      value={reviewerLocation}
                      onChange={(e) => setReviewerLocation(e.target.value)}
                      placeholder="e.g. London"
                      className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#263C32] focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-2">
                      Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          aria-label={`Rate ${star} stars`}
                          className="p-1"
                        >
                          <Star
                            className="w-5 h-5 text-[#B49A68]"
                            fill={star <= reviewRating ? '#B49A68' : 'none'}
                            strokeWidth={1.3}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-2">
                      Headline *
                    </label>
                    <input
                      required
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="Summary of your impression"
                      className="w-full h-11 px-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#263C32] focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] tracking-[0.16em] uppercase text-[#656058] mb-2">
                      Your Note *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share how this piece lives in your space..."
                      className="w-full p-3.5 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:border-[#263C32] focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-[#263C32] hover:bg-[#1D2E26] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
                    >
                      Publish Review
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {product.reviews.length === 0 ? (
            <p className="py-12 text-[14px] text-[#656058] font-light">
              No reflections have been inscribed yet for this edition. Be the first to share your thoughts.
            </p>
          ) : (
            <div className="divide-y divide-[#C9BFAA]">
              {product.reviews.map((rev) => (
                <article key={rev.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3 space-y-1">
                    <p className="text-[12px] tracking-[0.12em] uppercase text-[#252522]">
                      {rev.author}
                    </p>
                    <p className="text-[11px] text-[#656058]">{rev.location}</p>
                    <p className="text-[11px] text-[#858078] tabular-nums">{formatDate(rev.date)}</p>
                    {rev.verified && (
                      <p className="inline-flex items-center gap-1 text-[10px] tracking-[0.12em] uppercase text-[#263C32] pt-1">
                        <Check className="w-3 h-3" strokeWidth={1.7} /> Verified Client
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-9">
                    <div className="flex gap-1 mb-2.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-[#B49A68]" fill="#B49A68" strokeWidth={1} />
                      ))}
                    </div>
                    <h3 className="font-serif text-[23px] text-[#252522]">{rev.title}</h3>
                    <p className="text-[13px] text-[#656058] leading-[1.8] mt-2 font-light">
                      {rev.comment}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <div className="flex items-end justify-between mb-12 pb-5 border-b border-[#DDD5C4]">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
              Thoughtful Pairings
            </p>
            <h2 className="font-serif text-[36px] md:text-[44px] text-[#252522]">
              You May Also Consider
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-[11px] tracking-[0.18em] uppercase text-[#252522] border-b border-[#252522]/40 pb-1 hover:text-[#263C32]"
          >
            View Archive
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-[95] bg-[#1C1C19]/92 flex items-center justify-center p-4 md:p-10 no-print" role="dialog" aria-modal="true" aria-label="Image gallery lightbox">
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 w-11 h-11 border border-[#F1EBDD]/30 text-[#F1EBDD] flex items-center justify-center hover:bg-[#F1EBDD] hover:text-[#252522] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.35} />
            </button>
            <motion.img
              key={activeImage}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.name}
              className="max-h-[85vh] max-w-[90vw] object-contain"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
