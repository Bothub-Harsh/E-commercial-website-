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
  Cpu,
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
  getDiscountPercent,
} from '../utils/format';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { getProductBySlug } = useStore();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-28 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.16em] uppercase mb-4">
          Catalog Lookup
        </span>
        <h1 className="font-display font-bold text-[44px] text-[#171629]">Product Not Found</h1>
        <Link to="/shop" className="mt-8 inline-block px-8 py-4 rounded-full bg-[#171629] text-[#FFFFFF] text-[12px] font-bold tracking-[0.14em] uppercase">
          Browse Electronics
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
  const avgRating = computeAverageRating(product.reviews, product.rating);
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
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
      location: reviewerLocation.trim() || 'Verified Buyer',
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

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <InteractiveProductGallery
              images={product.images}
              productName={`${product.brand} ${product.name}`}
              badge={discount > 0 ? `${discount}% OFF` : product.badge}
            />
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-[128px] space-y-5">
            <div>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-[#E9E2FF] text-[#4263FF] text-[10px] font-bold tracking-[0.14em] uppercase">
                  {product.brand} · {product.model}
                </span>
                <a href="#reviews" className="flex items-center gap-1.5 text-[12px] text-[#5C5975]">
                  <Star className="w-4 h-4 text-[#FF4FA3]" fill="#FF4FA3" strokeWidth={0} />
                  <span className="font-bold text-[#171629] tabular-nums">{avgRating.toFixed(1)}</span>
                  <span>({product.reviewCount} reviews)</span>
                </a>
              </div>

              <h1 className="font-display font-bold text-[34px] md:text-[44px] leading-[1.06] text-[#171629] mt-3">
                {product.name}
              </h1>
              <p className="text-[14px] text-[#5C5975] mt-2">{product.subtitle}</p>

              <div className="mt-5 flex items-baseline gap-3 flex-wrap">
                <span className="font-display font-bold text-[36px] text-electric-gradient tabular-nums leading-none">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="text-[16px] text-[#858078] line-through tabular-nums">
                      MRP {formatCurrency(product.compareAtPrice)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold uppercase">
                      Save {formatCurrency(product.compareAtPrice - product.price)} ({discount}%)
                    </span>
                  </>
                )}
              </div>

              <div className="mt-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C5975]">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${getAvailabilityDotColor(product.availability)}`} />
                  {getAvailabilityLabel(product.availability, product.stock)}
                </span>
                <span>·</span>
                <span className="text-[#4263FF] normal-case tracking-normal">{product.warranty}</span>
              </div>
            </div>

            <p className="text-[14px] leading-[1.75] text-[#5C5975] pt-4 border-t border-[#E4E0F0]">
              {product.description}
            </p>

            {/* Key Highlights */}
            {product.highlights.length > 0 && (
              <div className="rounded-[18px] bg-[#F5F2FF] border border-[#E4E0F0] p-4 space-y-2">
                <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#8B5CF6]">
                  Key Highlights
                </p>
                <ul className="space-y-1.5 text-[12px] text-[#171629]">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#4263FF] shrink-0 mt-0.5" strokeWidth={2.4} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Variant / Finish Selector */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#5C5975] mb-2.5">
                Variant — <span className="text-[#171629]">{selectedFinish}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((finish) => {
                  const active = selectedFinish === finish;
                  return (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`px-4 py-2 rounded-full text-[12px] font-semibold border transition-all ${
                        active
                          ? 'bg-[#171629] text-[#C5F85C] border-[#171629]'
                          : 'bg-[#FFFFFF] text-[#171629] border-[#E4E0F0] hover:border-[#4263FF]'
                      }`}
                    >
                      {finish}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Qty + Add + Wishlist */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between rounded-full border border-[#E4E0F0] bg-[#F5F2FF] h-[54px] sm:w-32 px-2 shrink-0">
                <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="w-9 h-9 rounded-full hover:bg-[#FFFFFF] flex items-center justify-center">
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-[14px] font-bold tabular-nums">{quantity}</span>
                <button type="button" onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))} aria-label="Increase quantity" className="w-9 h-9 rounded-full hover:bg-[#FFFFFF] flex items-center justify-center">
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
                      <Check className="w-4 h-4" strokeWidth={2.4} /> Added to Cart!
                    </>
                  ) : outOfStock ? (
                    'Out of Stock'
                  ) : (
                    `Add to Cart — ${formatCurrency(product.price * quantity)}`
                  )}
                </button>
              </MagneticButton>

              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`h-[54px] sm:w-[54px] rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  saved ? 'bg-[#FF4FA3] border-[#FF4FA3] text-[#FFFFFF]' : 'bg-[#FFFFFF] border-[#E4E0F0] text-[#171629] hover:border-[#FF4FA3]'
                }`}
              >
                <Heart className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} />
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-2 py-4 px-3 rounded-[18px] bg-[#F5F2FF] border border-[#E4E0F0] text-center">
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#4263FF]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.06em]">
                  Free Over {formatCurrency(settings.complimentaryShippingThreshold)}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 border-x border-[#E4E0F0]">
                <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.06em]">Official Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="w-4 h-4 text-[#FF4FA3]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.06em]">7-Day Replace</span>
              </div>
            </div>

            {/* Delivery & Care Accordion */}
            <div className="divide-y divide-[#E4E0F0] border-y border-[#E4E0F0]">
              {[
                {
                  id: 'specs',
                  title: 'Shipping & Direct Reservation',
                  content:
                    'No payment gateway or card details are collected during checkout. Reserve online and receive insured dispatch confirmation across India.',
                },
                {
                  id: 'care',
                  title: 'Device Care & Support',
                  content: product.care,
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-3.5 flex items-center justify-between text-left text-[11px] font-bold tracking-[0.12em] uppercase text-[#171629]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-[#4263FF]' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="pb-4 text-[13px] text-[#5C5975] overflow-hidden">
                          {acc.content}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Technical Specifications Grid */}
      <section className="bg-[#171629] text-[#FFFFFF] py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E9E2FF]/15">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.14em] uppercase mb-2">
                <Cpu className="w-3 h-3" /> Technical Specifications
              </span>
              <h2 className="font-display font-bold text-[32px] md:text-[42px]">
                {product.brand} {product.name} — Spec Sheet
              </h2>
            </div>
            <span className="text-[12px] text-[#E9E2FF]/65 tabular-nums">SKU: {product.sku}</span>
          </div>

          <dl className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specs.map((spec) => (
              <div key={spec.label} className="rounded-[16px] bg-[#211F3A] border border-[#322F54] px-5 py-4 flex flex-col sm:flex-row sm:justify-between gap-1.5">
                <dt className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C5F85C] shrink-0">
                  {spec.label}
                </dt>
                <dd className="text-[14px] text-[#FFFFFF] sm:text-right font-medium">
                  {spec.value}
                </dd>
              </div>
            ))}
            <div className="rounded-[16px] bg-[#211F3A] border border-[#322F54] px-5 py-4 flex flex-col sm:flex-row sm:justify-between gap-1.5">
              <dt className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C5F85C] shrink-0">Warranty</dt>
              <dd className="text-[14px] text-[#FFFFFF] sm:text-right font-medium">{product.warranty}</dd>
            </div>
            <div className="rounded-[16px] bg-[#211F3A] border border-[#322F54] px-5 py-4 flex flex-col sm:flex-row sm:justify-between gap-1.5">
              <dt className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C5F85C] shrink-0">Origin</dt>
              <dd className="text-[14px] text-[#FFFFFF] sm:text-right font-medium">{product.origin}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-[#F5F2FF] border-b border-[#E4E0F0] py-20">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E0F0]">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#FF4FA3]/15 text-[#FF4FA3] text-[10px] font-bold tracking-[0.16em] uppercase mb-2">
                Ratings &amp; Reviews
              </span>
              <h2 className="font-display font-bold text-[34px] md:text-[42px] text-[#171629]">
                {avgRating.toFixed(1)}★ · {product.reviewCount} Ratings
              </h2>
            </div>
            <button type="button" onClick={() => setReviewFormOpen((o) => !o)} className="px-6 py-3 rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] text-[11px] font-bold tracking-[0.14em] uppercase self-start md:self-auto">
              {reviewFormOpen ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          <AnimatePresence>
            {reviewFormOpen && (
              <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} onSubmit={handleReviewSubmit} className="overflow-hidden border-b border-[#E4E0F0]">
                <div className="py-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                  <input required type="text" value={reviewerName} onChange={(e) => setReviewerName(e.target.value)} placeholder="Your Name *" className="h-11 px-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px]" />
                  <input type="text" value={reviewerLocation} onChange={(e) => setReviewerLocation(e.target.value)} placeholder="City (e.g. Bengaluru)" className="h-11 px-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px]" />
                  <div className="md:col-span-2 flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} type="button" onClick={() => setReviewRating(s)} aria-label={`Rate ${s} stars`}>
                        <Star className="w-5 h-5 text-[#FF4FA3]" fill={s <= reviewRating ? '#FF4FA3' : 'none'} />
                      </button>
                    ))}
                  </div>
                  <input required type="text" value={reviewTitle} onChange={(e) => setReviewTitle(e.target.value)} placeholder="Headline *" className="md:col-span-2 h-11 px-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px]" />
                  <textarea required rows={3} value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} placeholder="Share your experience *" className="md:col-span-2 p-4 rounded-[12px] bg-[#FFFFFF] border border-[#E4E0F0] text-[13px]" />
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
            <p className="py-10 text-[14px] text-[#5C5975]">Be the first buyer to write a detailed review for {product.name}.</p>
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

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display font-bold text-[34px] md:text-[44px] text-[#171629]">
            More Electronics
          </h2>
          <Link to="/shop" className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#4263FF]">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductTiltCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
