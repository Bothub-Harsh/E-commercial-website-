import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Minus,
  Plus,
  Star,
  ChevronDown,
  Check,
  Truck,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductTiltCard } from '../components/playground/ProductTiltCard';
import { InteractiveProductGallery } from '../components/playground/InteractiveProductGallery';
import { MagneticButton } from '../components/playground/MagneticButton';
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
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.16em] uppercase mb-4">
          Archive Lookup
        </span>
        <h1 className="font-display font-bold text-[44px] text-[#171629]">Object Not Found</h1>
        <Link
          to="/shop"
          className="mt-8 inline-block px-8 py-4 rounded-full bg-[#171629] text-[#FFFFFF] text-[12px] font-bold tracking-[0.14em] uppercase"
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

  const [selectedFinish, setSelectedFinish] = useState(
    product.selectedDefaultFinish || product.finishes[0],
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('specs');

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
  const outOfStock = product.availability === 'out_of_stock' && product.stock <= 0;

  const handleAdd = () => {
    addToCart(product.id, quantity, selectedFinish, true);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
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
        <dl className="divide-y divide-[#E4E0F0] text-[13px]">
          {product.specs.map((spec) => (
            <div key={spec.label} className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#5C5975]">{spec.label}</dt>
              <dd className="text-[#171629] font-medium text-right">{spec.value}</dd>
            </div>
          ))}
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#5C5975]">SKU</dt>
            <dd className="text-[#171629] tabular-nums">{product.sku}</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-4">
            <dt className="text-[#5C5975]">Origin</dt>
            <dd className="text-[#171629] font-medium">{product.origin}</dd>
          </div>
        </dl>
      ),
    },
    {
      id: 'care',
      title: 'Materials & Care',
      content: <p className="text-[13px] text-[#5C5975] leading-[1.75]">{product.care}</p>,
    },
    {
      id: 'shipping',
      title: 'Delivery & Studio Reservation',
      content: (
        <div className="text-[13px] text-[#5C5975] leading-[1.75] space-y-2">
          <p>
            Complimentary shipping applies automatically over{' '}
            <strong className="text-[#171629]">{formatCurrency(settings.complimentaryShippingThreshold)}</strong>.
            Standard tracked courier is {formatCurrency(settings.standardShippingFee)}.
          </p>
          <p>No payment gateway or card details are collected during checkout.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#FFFFFF]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pt-8 pb-5">
        <nav aria-label="Breadcrumb" className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C5975] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#4263FF]">Home</Link>
          <span>/</span>
          <Link to={`/collections/${product.collection}`} className="hover:text-[#4263FF]">
            {product.collectionLabel}
          </Link>
          <span>/</span>
          <span className="text-[#171629]">{product.name}</span>
        </nav>
      </div>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <InteractiveProductGallery
              images={product.images}
              productName={product.name}
              badge={product.badge}
            />
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-[128px] space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <Link
                  to={`/collections/${product.collection}`}
                  className="px-3 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.14em] uppercase"
                >
                  {product.collectionLabel}
                </Link>
                {product.reviews.length > 0 && (
                  <a href="#reviews" className="flex items-center gap-1.5 text-[12px] text-[#5C5975]">
                    <Star className="w-4 h-4 text-[#FF4FA3]" fill="#FF4FA3" strokeWidth={0} />
                    <span className="font-bold text-[#171629] tabular-nums">{avgRating.toFixed(1)}</span>
                    <span>({product.reviews.length})</span>
                  </a>
                )}
              </div>

              <h1 className="font-display font-bold text-[36px] md:text-[46px] leading-[1.04] text-[#171629] mt-3">
                {product.name}
              </h1>
              <p className="text-[14px] text-[#5C5975] mt-2">{product.subtitle}</p>

              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-display font-bold text-[34px] text-electric-gradient tabular-nums leading-none">
                  {formatCurrency(product.price)}
                </span>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C5975]">
                  <span className={`w-2 h-2 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
                  {getAvailabilityLabel(product.availability, product.stock)}
                </span>
              </div>
            </div>

            <p className="text-[14px] leading-[1.8] text-[#5C5975] pt-4 border-t border-[#E4E0F0]">
              {product.description}
            </p>

            {/* Finish variants */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#5C5975] mb-3">
                Finish — <span className="text-[#171629]">{selectedFinish}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((finish) => {
                  const active = selectedFinish === finish;
                  return (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      aria-pressed={active}
                      className={`px-4 py-2 rounded-full text-[12px] font-semibold border transition-all ${
                        active
                          ? 'bg-[#171629] text-[#C5F85C] border-[#171629]'
                          : 'bg-[#F5F2FF] text-[#171629] border-[#E4E0F0] hover:border-[#4263FF]'
                      }`}
                    >
                      {finish}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Qty + Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between rounded-full border border-[#E4E0F0] bg-[#F5F2FF] h-[54px] sm:w-32 px-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full hover:bg-[#FFFFFF] flex items-center justify-center"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-[14px] font-bold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(product.availability === 'made_to_order' ? 10 : Math.max(1, product.stock), q + 1),
                    )
                  }
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full hover:bg-[#FFFFFF] flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <MagneticButton className="flex-1">
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAdd}
                  className={`w-full h-[54px] rounded-full text-[12px] font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors ${
                    addedFeedback
                      ? 'bg-[#C5F85C] text-[#171629]'
                      : outOfStock
                        ? 'bg-[#858078] text-[#FFFFFF]'
                        : 'bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF]'
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={2.4} />
                      Added to Bag!
                    </>
                  ) : outOfStock ? (
                    'Currently Unavailable'
                  ) : (
                    `Add to Bag — ${formatCurrency(product.price * quantity)}`
                  )}
                </button>
              </MagneticButton>

              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`h-[54px] sm:w-[54px] rounded-full border-2 flex items-center justify-center gap-2 shrink-0 transition-colors ${
                  saved
                    ? 'bg-[#FF4FA3] border-[#FF4FA3] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#E4E0F0] text-[#171629] hover:border-[#FF4FA3]'
                }`}
              >
                <Heart className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} />
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-2 py-4 px-3 rounded-[18px] bg-[#F5F2FF] border border-[#E4E0F0] text-center">
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#4263FF]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.08em]">Free Over $350</span>
              </div>
              <div className="flex flex-col items-center gap-1 border-x border-[#E4E0F0]">
                <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.08em]">Studio Craft</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="w-4 h-4 text-[#FF4FA3]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.08em]">30-Day Returns</span>
              </div>
            </div>

            <div className="divide-y divide-[#E4E0F0] border-y border-[#E4E0F0]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-left text-[12px] font-bold tracking-[0.12em] uppercase text-[#171629]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-[#4263FF]' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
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

      {/* Reviews */}
      <section id="reviews" className="bg-[#F5F2FF] border-y border-[#E4E0F0] py-20">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E0F0]">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#FF4FA3]/15 text-[#FF4FA3] text-[10px] font-bold tracking-[0.16em] uppercase mb-2">
                Reviews
              </span>
              <h2 className="font-display font-bold text-[34px] md:text-[42px] text-[#171629]">
                Client Impressions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setReviewFormOpen((o) => !o)}
              className="px-6 py-3 rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] text-[11px] font-bold tracking-[0.14em] uppercase self-start md:self-auto transition-colors"
            >
              {reviewFormOpen ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          <AnimatePresence>
            {reviewFormOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleReviewSubmit}
                className="overflow-hidden border-b border-[#E4E0F0]"
              >
                <div className="py-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                  <input required type="text" value={reviewerName} onChange={(e) => setReviewerName(e.target.value)} placeholder="Your Name *" className="h-11 px-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px] focus:border-[#4263FF] focus:outline-none" />
                  <input type="text" value={reviewerLocation} onChange={(e) => setReviewerLocation(e.target.value)} placeholder="City" className="h-11 px-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px] focus:border-[#4263FF] focus:outline-none" />
                  <div className="md:col-span-2 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} type="button" onClick={() => setReviewRating(s)} aria-label={`Rate ${s} stars`}>
                        <Star className="w-5 h-5 text-[#FF4FA3]" fill={s <= reviewRating ? '#FF4FA3' : 'none'} />
                      </button>
                    ))}
                  </div>
                  <input required type="text" value={reviewTitle} onChange={(e) => setReviewTitle(e.target.value)} placeholder="Headline *" className="md:col-span-2 h-11 px-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px] focus:border-[#4263FF] focus:outline-none" />
                  <textarea required rows={3} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Your thoughts *" className="md:col-span-2 p-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px] focus:border-[#4263FF] focus:outline-none" />
                  <div className="md:col-span-2">
                    <button type="submit" className="px-7 py-3 rounded-full bg-[#4263FF] text-[#FFFFFF] text-[11px] font-bold tracking-[0.14em] uppercase">
                      Publish Review
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {product.reviews.length === 0 ? (
            <p className="py-10 text-[14px] text-[#5C5975]">No reviews yet — be the first to leave your impression.</p>
          ) : (
            <div className="divide-y divide-[#E4E0F0]">
              {product.reviews.map((rev) => (
                <article key={rev.id} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3 space-y-1">
                    <p className="font-display font-bold text-[14px] text-[#171629]">{rev.author}</p>
                    <p className="text-[12px] text-[#5C5975]">{rev.location}</p>
                    <p className="text-[11px] text-[#858078] tabular-nums">{formatDate(rev.date)}</p>
                  </div>
                  <div className="md:col-span-9">
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-[#FF4FA3]" fill="#FF4FA3" strokeWidth={0} />
                      ))}
                    </div>
                    <h3 className="font-display font-bold text-[20px] text-[#171629]">{rev.title}</h3>
                    <p className="text-[14px] text-[#5C5975] mt-1.5 leading-relaxed">{rev.comment}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display font-bold text-[34px] md:text-[44px] text-[#171629]">
            Related Pieces
          </h2>
          <Link to="/shop" className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#4263FF]">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {relatedProducts.map((p) => (
            <ProductTiltCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
