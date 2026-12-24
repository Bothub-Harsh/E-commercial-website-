import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';

export const CollectionPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useStore();

  const collection = COLLECTIONS.find((c) => c.slug === slug);
  const collectionProducts = useMemo(
    () => products.filter((p) => p.collection === slug),
    [products, slug],
  );
  const otherCollections = COLLECTIONS.filter((c) => c.slug !== slug).slice(0, 3);

  if (!collection) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-28 text-center">
        <h1 className="font-serif text-[42px] text-[#252522]">Collection Not Found</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block px-7 py-3.5 bg-[#252522] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase"
        >
          Return to Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF]">
      {/* Collection Hero */}
      <section className="bg-playground-mesh text-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 px-6 md:px-10 lg:px-12 py-14 md:py-20 flex flex-col justify-between">
            <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-[#E9E2FF]/70 flex items-center gap-2">
              <Link to="/" className="hover:text-[#C5F85C]">Home</Link>
              <span>/</span>
              <Link to="/shop" className="hover:text-[#C5F85C]">Collections</Link>
              <span>/</span>
              <span className="text-[#C5F85C]">{collection.shortName}</span>
            </nav>

            <div className="my-10">
              <span className="inline-block px-3 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.18em] uppercase mb-4">
                {collection.eyebrow}
              </span>
              <h1 className="font-display font-bold text-[46px] md:text-[62px] leading-[1.0] text-[#FFFFFF]">
                {collection.name}
              </h1>
              <p className="text-[15px] text-[#E9E2FF]/85 font-light leading-[1.75] mt-5 max-w-xl">
                {collection.description}
              </p>
              <p className="font-accent italic text-[22px] text-[#C5F85C] mt-4 max-w-lg">
                {collection.curatorialNote}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E9E2FF]/20 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#E9E2FF]/75">
              <span>{collectionProducts.length} Active Pieces</span>
              <span>Small-Batch Studio Edition</span>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#EDE6D7]">
            <img
              src={collection.image}
              alt={collection.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Collection Products */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Other Collections */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pb-20">
        <div className="border-t border-[#DDD5C4] pt-14">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-[32px] md:text-[38px] text-[#252522]">
              Continue Exploring
            </h2>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32]"
            >
              All Collections
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {otherCollections.map((c) => (
              <Link key={c.slug} to={`/collections/${c.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#EDE6D7] border border-[#DDD5C4]">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#B49A68] mt-3.5">
                  {c.eyebrow}
                </p>
                <p className="font-serif text-[23px] text-[#252522] group-hover:text-[#263C32] mt-0.5">
                  {c.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
};
