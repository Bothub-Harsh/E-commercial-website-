import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, products, addToCart } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FFFFFF] py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="pb-8 border-b border-[#DDD5C4] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
              Personal Selection
            </p>
            <h1 className="font-serif text-[42px] md:text-[52px] leading-none text-[#252522]">
              Saved Wishlist
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              onClick={() => {
                savedProducts.forEach((p) =>
                  addToCart(p.id, 1, p.selectedDefaultFinish, false),
                );
              }}
              className="px-6 py-3 rounded-full bg-[#4263FF] hover:bg-[#171629] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase transition-colors self-start sm:self-auto"
            >
              Add All to Bag ({savedProducts.length})
            </button>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center max-w-md mx-auto">
            <div className="w-14 h-14 mx-auto border border-[#C9BFAA] bg-[#F1EBDD] flex items-center justify-center mb-6">
              <Heart className="w-6 h-6 text-[#858078]" strokeWidth={1.25} />
            </div>
            <h2 className="font-serif text-[32px] text-[#252522]">No saved pieces yet</h2>
            <p className="text-[14px] text-[#656058] mt-2 font-light leading-relaxed">
              Mark objects with the heart emblem as you browse to keep a personal shortlist for future interiors.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-[#252522] hover:bg-[#263C32] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
            >
              Explore Archive
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-7 gap-y-12">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
