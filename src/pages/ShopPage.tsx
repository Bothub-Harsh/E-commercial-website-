import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { ProductTiltCard } from '../components/playground/ProductTiltCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { getDiscountPercent } from '../utils/format';

export const ShopPage: React.FC = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const categoryParam = searchParams.get('category') ?? 'all';
  const filterParam = searchParams.get('filter') ?? 'all';
  const queryParam = searchParams.get('q') ?? '';
  const sortParam = searchParams.get('sort') ?? 'featured';

  const [brandFilter, setBrandFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [localQuery, setLocalQuery] = useState(queryParam);

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products],
  );

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'featured') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setIsLoading(true);
    setSearchParams(next, { replace: true });
    window.setTimeout(() => setIsLoading(false), 180);
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];
    const effectiveQ = (localQuery || queryParam).trim().toLowerCase();

    if (categoryParam !== 'all') {
      list = list.filter((p) => p.collection === categoryParam);
    }
    if (filterParam === 'bestsellers') list = list.filter((p) => p.isBestSeller);
    else if (filterParam === 'new') list = list.filter((p) => p.isNewArrival);
    else if (filterParam === 'deals') list = list.filter((p) => p.isTopDeal || getDiscountPercent(p.price, p.compareAtPrice) > 0);
    else if (filterParam === 'trending') list = list.filter((p) => p.isTrending);

    if (brandFilter !== 'all') list = list.filter((p) => p.brand === brandFilter);
    if (priceRange === 'under20k') list = list.filter((p) => p.price < 20000);
    else if (priceRange === '20k-80k') list = list.filter((p) => p.price >= 20000 && p.price <= 80000);
    else if (priceRange === '80k-120k') list = list.filter((p) => p.price > 80000 && p.price <= 120000);
    else if (priceRange === 'above120k') list = list.filter((p) => p.price > 120000);

    if (minRating === '4.8') list = list.filter((p) => p.rating >= 4.8);
    else if (minRating === '4.5') list = list.filter((p) => p.rating >= 4.5);

    if (inStockOnly) {
      list = list.filter((p) => p.availability === 'in_stock' || p.availability === 'low_stock');
    }
    if (effectiveQ) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(effectiveQ) ||
          p.brand.toLowerCase().includes(effectiveQ) ||
          p.collectionLabel.toLowerCase().includes(effectiveQ) ||
          p.subtitle.toLowerCase().includes(effectiveQ) ||
          p.specs.some((s) => s.value.toLowerCase().includes(effectiveQ)),
      );
    }

    switch (sortParam) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        list.sort(
          (a, b) =>
            getDiscountPercent(b.price, b.compareAtPrice) -
            getDiscountPercent(a.price, a.compareAtPrice),
        );
        break;
      case 'newest':
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
        break;
    }

    return list;
  }, [
    products,
    categoryParam,
    filterParam,
    queryParam,
    localQuery,
    brandFilter,
    priceRange,
    minRating,
    inStockOnly,
    sortParam,
  ]);

  const clearAll = () => {
    setSearchParams({});
    setBrandFilter('all');
    setPriceRange('all');
    setMinRating('all');
    setInStockOnly(false);
    setLocalQuery('');
  };

  const hasActiveFilters =
    categoryParam !== 'all' ||
    filterParam !== 'all' ||
    brandFilter !== 'all' ||
    priceRange !== 'all' ||
    minRating !== 'all' ||
    Boolean(queryParam || localQuery) ||
    inStockOnly;

  const pageHeading =
    filterParam === 'deals'
      ? 'Top Electronics Deals'
      : filterParam === 'new'
        ? 'Latest Tech Drops'
        : filterParam === 'bestsellers'
          ? 'Best-Selling Electronics'
          : 'All Electronics';

  return (
    <div className="bg-[#FFFFFF]">
      <section className="relative bg-playground-mesh text-[#FFFFFF] py-14 md:py-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-[#E9E2FF]/70 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-[#C5F85C]">Home</Link>
            <span>/</span>
            <span className="text-[#C5F85C]">Electronics</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display font-bold text-[44px] md:text-[60px] leading-[1.0]">
                {pageHeading}
              </h1>
              <p className="text-[14px] text-[#E9E2FF]/80 mt-3 max-w-xl leading-relaxed">
                Filter across 12 electronics categories, brands, INR price bands, ratings, and live availability.
              </p>
            </div>
            <p className="text-[12px] font-bold tracking-[0.16em] uppercase text-[#C5F85C] tabular-nums shrink-0">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[108px] z-30 bg-[#FFFFFF]/95 backdrop-blur-xl border-b border-[#E4E0F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-4 space-y-3">
          {/* Categories row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => updateParam('category', 'all')}
              className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase border whitespace-nowrap transition-colors ${
                categoryParam === 'all'
                  ? 'bg-[#171629] text-[#C5F85C] border-[#171629]'
                  : 'border-[#E4E0F0] text-[#171629] hover:border-[#4263FF]'
              }`}
            >
              All (12)
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => updateParam('category', col.slug)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase border whitespace-nowrap transition-colors ${
                  categoryParam === col.slug
                    ? 'bg-[#4263FF] text-[#FFFFFF] border-[#4263FF]'
                    : 'border-[#E4E0F0] text-[#171629] hover:border-[#4263FF]'
                }`}
              >
                {col.shortName}
              </button>
            ))}
          </div>

          {/* Search + Facets */}
          <div className="flex flex-wrap items-center gap-3 justify-between">
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="w-3.5 h-3.5 text-[#5C5975] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder="Search name, brand, spec..."
                className="w-full h-9 pl-9 pr-3 rounded-full bg-[#F5F2FF] border border-[#E4E0F0] text-[12px] focus:border-[#4263FF] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Filter by brand"
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="h-9 px-3 rounded-full bg-[#FFFFFF] border border-[#E4E0F0] text-[11px] font-semibold focus:border-[#4263FF] focus:outline-none"
              >
                <option value="all">All Brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>

              <select
                aria-label="Filter by INR price range"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="h-9 px-3 rounded-full bg-[#FFFFFF] border border-[#E4E0F0] text-[11px] font-semibold focus:border-[#4263FF] focus:outline-none"
              >
                <option value="all">Any Price</option>
                <option value="under20k">Under ₹20,000</option>
                <option value="20k-80k">₹20,000 – ₹80,000</option>
                <option value="80k-120k">₹80,000 – ₹1,20,000</option>
                <option value="above120k">Above ₹1,20,000</option>
              </select>

              <select
                aria-label="Filter by rating"
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="h-9 px-3 rounded-full bg-[#FFFFFF] border border-[#E4E0F0] text-[11px] font-semibold focus:border-[#4263FF] focus:outline-none"
              >
                <option value="all">Any Rating</option>
                <option value="4.8">4.8★ &amp; Up</option>
                <option value="4.5">4.5★ &amp; Up</option>
              </select>

              <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5C5975] cursor-pointer px-1">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="accent-[#4263FF] w-3.5 h-3.5"
                />
                In Stock
              </label>

              <div className="flex items-center gap-1.5 border border-[#E4E0F0] rounded-full px-3 h-9 bg-[#F5F2FF]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#4263FF]" />
                <select
                  aria-label="Sort products"
                  value={sortParam}
                  onChange={(e) => updateParam('sort', e.target.value)}
                  className="bg-transparent text-[11px] font-semibold focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="rating">Top Rated</option>
                  <option value="discount">Biggest Discount</option>
                  <option value="newest">Newest Launch</option>
                  <option value="price_asc">Price: Low → High</option>
                  <option value="price_desc">Price: High → Low</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF4FA3] hover:underline"
                >
                  <X className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-14 md:py-20">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center rounded-[28px] bg-[#F5F2FF] border border-[#E4E0F0] px-6">
            <h2 className="font-display font-bold text-[30px] text-[#171629]">
              No matching gadgets found
            </h2>
            <p className="text-[13px] text-[#5C5975] mt-2">
              Try clearing a brand or price filter to explore all 12 electronics categories.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 px-7 py-3 rounded-full bg-[#171629] text-[#C5F85C] text-[11px] font-bold tracking-[0.14em] uppercase"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductTiltCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection />
    </div>
  );
};
