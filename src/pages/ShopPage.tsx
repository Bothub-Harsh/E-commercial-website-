import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { NewsletterSection } from '../components/NewsletterSection';

export const ShopPage: React.FC = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const categoryParam = searchParams.get('category') ?? 'all';
  const filterParam = searchParams.get('filter') ?? 'all';
  const queryParam = searchParams.get('q') ?? '';
  const sortParam = searchParams.get('sort') ?? 'featured';

  const [inStockOnly, setInStockOnly] = useState(false);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'featured') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setIsLoading(true);
    setSearchParams(next, { replace: true });
    window.setTimeout(() => setIsLoading(false), 200);
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (categoryParam !== 'all') {
      list = list.filter((p) => p.collection === categoryParam);
    }
    if (filterParam === 'bestsellers') {
      list = list.filter((p) => p.isBestSeller);
    } else if (filterParam === 'new') {
      list = list.filter((p) => p.isNewArrival);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.availability === 'in_stock' || p.availability === 'low_stock');
    }
    if (queryParam.trim()) {
      const q = queryParam.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.collectionLabel.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    switch (sortParam) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)));
        break;
    }

    return list;
  }, [products, categoryParam, filterParam, queryParam, sortParam, inStockOnly]);

  const clearAll = () => {
    setSearchParams({});
    setInStockOnly(false);
  };

  const hasActiveFilters =
    categoryParam !== 'all' || filterParam !== 'all' || Boolean(queryParam) || inStockOnly;

  const pageHeading =
    filterParam === 'bestsellers'
      ? 'Best-Selling Objects'
      : filterParam === 'new'
        ? 'New Arrivals'
        : queryParam
          ? `Search: “${queryParam}”`
          : 'The Complete Archive';

  return (
    <div className="bg-[#FFFFFF]">
      {/* Editorial Header */}
      <section className="relative bg-playground-mesh text-[#FFFFFF] py-14 md:py-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-[#E9E2FF]/70 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-[#C5F85C]">Home</Link>
            <span>/</span>
            <span className="text-[#C5F85C]">Archive</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display font-bold text-[44px] md:text-[60px] leading-[1.0] text-[#FFFFFF]">
                {pageHeading}
              </h1>
              <p className="text-[14px] text-[#E9E2FF]/80 mt-3 font-light max-w-xl leading-relaxed">
                Small-batch domestic pieces curated across stoneware, unlacquered brass lighting, washed flax, and Italian saddle leather.
              </p>
            </div>
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#C5F85C] tabular-nums shrink-0">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Object' : 'Objects'}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="sticky top-[108px] z-30 bg-[#FFFFFF]/95 backdrop-blur-xl border-b border-[#E4E0F0]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <button
              type="button"
              onClick={() => updateParam('category', 'all')}
              className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase border whitespace-nowrap transition-colors ${
                categoryParam === 'all'
                  ? 'bg-[#171629] text-[#C5F85C] border-[#171629]'
                  : 'border-[#E4E0F0] text-[#171629] hover:border-[#4263FF]'
              }`}
            >
              All
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => updateParam('category', col.slug)}
                className={`px-4 py-2 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase border whitespace-nowrap transition-colors ${
                  categoryParam === col.slug
                    ? 'bg-[#4263FF] text-[#FFFFFF] border-[#4263FF]'
                    : 'border-[#E4E0F0] text-[#171629] hover:border-[#4263FF]'
                }`}
              >
                {col.shortName}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 justify-between lg:justify-end">
            <label className="inline-flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase text-[#656058] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="accent-[#263C32] w-3.5 h-3.5"
              />
              In Stock Only
            </label>

            <div className="flex items-center gap-2 border border-[#C9BFAA] px-3 h-9 bg-[#FFFFFF]/60">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#656058]" strokeWidth={1.4} />
              <label htmlFor="sort-select" className="sr-only">Sort objects</label>
              <select
                id="sort-select"
                value={sortParam}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="bg-transparent text-[11px] tracking-[0.12em] uppercase text-[#252522] focus:outline-none pr-2"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-[10px] tracking-[0.16em] uppercase text-[#7A342E] hover:underline"
              >
                <X className="w-3 h-3" strokeWidth={1.5} />
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-14 md:py-20">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-[#F1EBDD] border border-[#DDD5C4] px-6">
            <h2 className="font-serif text-[32px] text-[#252522]">No matching objects found</h2>
            <p className="text-[13px] text-[#656058] mt-2 font-light">
              Adjust your filters or explore the full Harrow &amp; Vale collection.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 px-7 py-3.5 bg-[#252522] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase hover:bg-[#263C32] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <NewsletterSection />
    </div>
  );
};
