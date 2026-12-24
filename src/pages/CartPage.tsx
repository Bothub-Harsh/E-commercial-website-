import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, Tag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';
import { MagneticButton } from '../components/playground/MagneticButton';

export const CartPage: React.FC = () => {
  const {
    cart,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    courtesyCode,
    courtesyDiscount,
    applyCourtesyCode,
    clearCourtesyCode,
    settings,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');

  const threshold = settings.complimentaryShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);
  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= threshold ? 0 : settings.standardShippingFee;
  const total = Math.max(0, cartSubtotal - courtesyDiscount + shippingFee);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const ok = applyCourtesyCode(codeInput);
    if (ok) setCodeInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#F8F5EF] py-24 md:py-32 px-6">
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 mx-auto border border-[#C9BFAA] bg-[#F1EBDD] flex items-center justify-center mb-6">
            <ShoppingBag className="w-7 h-7 text-[#858078]" strokeWidth={1.2} />
          </div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
            Shopping Bag
          </p>
          <h1 className="font-serif text-[42px] text-[#252522] leading-tight">
            Your bag is currently empty
          </h1>
          <p className="text-[14px] text-[#656058] mt-3 font-light leading-relaxed">
            Explore our collection of wheel-thrown ceramics, burnished brass lighting, and woven linens.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2.5 px-8 py-4 bg-[#252522] hover:bg-[#263C32] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
          >
            Continue Browsing
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF] py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="pb-8 border-b border-[#DDD5C4] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
              Order Review
            </p>
            <h1 className="font-serif text-[42px] md:text-[52px] leading-none text-[#252522]">
              Shopping Bag
            </h1>
          </div>
          <Link
            to="/shop"
            className="text-[11px] tracking-[0.18em] uppercase text-[#656058] hover:text-[#252522] border-b border-[#C9BFAA] pb-0.5 self-start sm:self-auto"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Free Shipping Notice */}
        <div className="mt-8 p-5 bg-[#F1EBDD] border border-[#DDD5C4]">
          <p className="text-[12px] text-[#252522] mb-2.5">
            {remaining === 0 ? (
              <span>Your selection qualifies for complimentary white-glove courier delivery.</span>
            ) : (
              <span>
                Add <strong className="font-medium tabular-nums">{formatCurrency(remaining)}</strong> more to unlock complimentary white-glove courier delivery.
              </span>
            )}
          </p>
          <div className="h-[2px] w-full bg-[#DDD5C4]">
            <div
              className="h-full bg-[#263C32] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bag Line Items */}
          <div className="lg:col-span-8">
            <div className="hidden md:grid grid-cols-12 text-[10px] tracking-[0.2em] uppercase text-[#858078] pb-3 border-b border-[#DDD5C4]">
              <span className="col-span-6">Object</span>
              <span className="col-span-3 text-center">Quantity</span>
              <span className="col-span-3 text-right">Subtotal</span>
            </div>

            <ul className="divide-y divide-[#DDD5C4]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.finish}`}
                    className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                  >
                    <div className="md:col-span-6 flex gap-5">
                      <Link
                        to={`/product/${product.slug}`}
                        className="w-24 h-32 bg-[#EDE6D7] border border-[#DDD5C4] shrink-0 overflow-hidden"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-col justify-between py-0.5">
                        <div>
                          <p className="text-[9px] tracking-[0.18em] uppercase text-[#858078]">
                            {product.collectionLabel}
                          </p>
                          <Link
                            to={`/product/${product.slug}`}
                            className="font-serif text-[22px] leading-snug text-[#252522] hover:text-[#263C32] block mt-0.5"
                          >
                            {product.name}
                          </Link>
                          <p className="text-[12px] text-[#656058] mt-1">{item.finish}</p>
                          <p className="text-[12px] text-[#858078] tabular-nums mt-0.5">
                            {formatCurrency(product.price)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.finish)}
                          className="mt-3 inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#858078] hover:text-[#7A342E] self-start"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.35} />
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-3 flex md:justify-center">
                      <div className="flex items-center border border-[#C9BFAA] h-10 bg-[#FFFFFF]/60">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.finish, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-10 h-full flex items-center justify-center hover:bg-[#F1EBDD]"
                        >
                          <Minus className="w-3.5 h-3.5" strokeWidth={1.4} />
                        </button>
                        <span className="w-10 text-center text-[13px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.finish, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-10 h-full flex items-center justify-center hover:bg-[#F1EBDD]"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={1.4} />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-3 md:text-right font-serif text-[23px] text-[#252522] tabular-nums">
                      {formatCurrency(product.price * item.quantity)}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4 rounded-[26px] bg-[#F5F2FF] border border-[#E4E0F0] p-7 lg:sticky lg:top-[128px] space-y-6">
            <h2 className="font-serif text-[28px] text-[#252522] pb-4 border-b border-[#C9BFAA]">
              Order Summary
            </h2>

            {/* Courtesy Code */}
            <div>
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                Courtesy Code
              </p>
              {courtesyCode ? (
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#263C32]/10 border border-[#263C32]/30 text-[12px] text-[#263C32]">
                  <span className="inline-flex items-center gap-2 tracking-[0.08em] uppercase font-medium">
                    <Tag className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {courtesyCode} (−10%)
                  </span>
                  <button
                    type="button"
                    onClick={clearCourtesyCode}
                    aria-label="Remove courtesy code"
                    className="hover:text-[#7A342E]"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCode} className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="WELCOME10"
                    className="flex-1 h-10 px-3 bg-[#FFFFFF] border border-[#C9BFAA] text-[12px] uppercase tracking-[0.1em] placeholder:text-[#858078]/60 focus:border-[#263C32] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 border border-[#252522] text-[10px] tracking-[0.16em] uppercase hover:bg-[#252522] hover:text-[#F8F5EF] transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-2.5 text-[13px] pt-2 border-t border-[#C9BFAA]">
              <div className="flex justify-between text-[#656058]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#252522]">{formatCurrency(cartSubtotal)}</span>
              </div>
              {courtesyDiscount > 0 && (
                <div className="flex justify-between text-[#263C32]">
                  <span>Courtesy Allowance</span>
                  <span className="tabular-nums">−{formatCurrency(courtesyDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#656058]">
                <span>White-Glove Courier</span>
                <span className="tabular-nums text-[#252522]">
                  {shippingFee === 0 ? 'Complimentary' : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-4 mt-2 border-t border-[#C9BFAA] items-baseline">
                <span className="text-[11px] tracking-[0.18em] uppercase text-[#252522]">
                  Total Value
                </span>
                <span className="font-serif text-[30px] text-[#252522] tabular-nums">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#656058] font-light leading-relaxed">
              No payment methods or card details are collected on this storefront. Orders are submitted directly to our Bloomsbury dispatch desk.
            </p>

            <MagneticButton className="w-full">
              <Link
                to="/checkout"
                className="w-full h-13 py-4 rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] text-[11px] font-bold tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </MagneticButton>
          </aside>
        </div>
      </div>
    </div>
  );
};
