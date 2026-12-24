import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    courtesyDiscount,
    settings,
  } = useStore();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setCartOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKeyDown);
      };
    }
  }, [isCartOpen, setCartOpen]);

  const threshold = settings.complimentaryShippingThreshold;
  const remaining = Math.max(0, threshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / threshold) * 100);
  const estimatedShipping =
    cartSubtotal === 0 || cartSubtotal >= threshold ? 0 : settings.standardShippingFee;
  const estimatedTotal = Math.max(0, cartSubtotal - courtesyDiscount + estimatedShipping);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[80] no-print" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#252522]/45 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 w-full max-w-[440px] bg-[#FFFFFF] border-l border-[#E4E0F0] flex flex-col shadow-[-24px_0_70px_-24px_rgba(23,22,41,0.3)]"
          >
            {/* Top */}
            <div className="h-[70px] px-6 flex items-center justify-between border-b border-[#DDD5C4] shrink-0">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-serif text-[25px] text-[#252522]">Shopping Bag</h2>
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#858078] tabular-nums">
                  ({cart.reduce((s, i) => s + i.quantity, 0)})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5 text-[#252522] hover:text-[#263C32] transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.35} />
              </button>
            </div>

            {/* Complimentary Shipping Progress */}
            {cart.length > 0 && (
              <div className="px-6 py-4 bg-[#F1EBDD] border-b border-[#DDD5C4] shrink-0">
                <p className="text-[11px] tracking-[0.06em] text-[#252522] mb-2.5">
                  {remaining === 0 ? (
                    <span>Complimentary white-glove shipping unlocked.</span>
                  ) : (
                    <span>
                      Add <span className="font-medium tabular-nums">{formatCurrency(remaining)}</span> for complimentary white-glove shipping.
                    </span>
                  )}
                </p>
                <div className="w-full h-[2px] bg-[#DDD5C4] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#263C32]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 border border-[#DDD5C4] flex items-center justify-center mb-5 bg-[#F1EBDD]">
                    <ShoppingBag className="w-6 h-6 text-[#858078]" strokeWidth={1.25} />
                  </div>
                  <p className="font-serif text-[26px] text-[#252522]">Your bag is empty</p>
                  <p className="text-[13px] text-[#656058] mt-2 max-w-[260px] font-light leading-relaxed">
                    Explore flagship smartphones, creator laptops, lossless audio, gaming gear, and smart home electronics.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="mt-7 px-7 py-3.5 bg-[#252522] hover:bg-[#263C32] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase transition-colors"
                  >
                    Explore the Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#DDD5C4]">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li key={`${item.productId}-${item.finish}`} className="py-5 first:pt-0 flex gap-4">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="w-20 h-[106px] bg-[#EDE6D7] border border-[#DDD5C4] shrink-0 overflow-hidden"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={() => setCartOpen(false)}
                                className="font-serif text-[18px] leading-snug text-[#252522] hover:text-[#263C32]"
                              >
                                {product.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId, item.finish)}
                                aria-label={`Remove ${product.name}`}
                                className="text-[#858078] hover:text-[#7A342E] transition-colors p-0.5 shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                              </button>
                            </div>
                            <p className="text-[11px] text-[#656058] mt-0.5">{item.finish}</p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#C9BFAA] h-8">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.productId, item.finish, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="w-8 h-full flex items-center justify-center text-[#252522] hover:bg-[#F1EBDD] transition-colors"
                              >
                                <Minus className="w-3 h-3" strokeWidth={1.5} />
                              </button>
                              <span className="w-8 text-center text-[12px] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.productId, item.finish, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="w-8 h-full flex items-center justify-center text-[#252522] hover:bg-[#F1EBDD] transition-colors"
                              >
                                <Plus className="w-3 h-3" strokeWidth={1.5} />
                              </button>
                            </div>
                            <span className="text-[13px] text-[#252522] tabular-nums">
                              {formatCurrency(product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#F1EBDD] border-t border-[#DDD5C4] shrink-0 space-y-4">
                <div className="space-y-1.5 text-[13px]">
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
                    <span>Courier Delivery</span>
                    <span className="tabular-nums text-[#252522]">
                      {estimatedShipping === 0 ? 'Complimentary' : formatCurrency(estimatedShipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2.5 mt-2 border-t border-[#C9BFAA] font-medium text-[#252522]">
                    <span className="uppercase text-[11px] tracking-[0.14em] self-center">
                      Estimated Total
                    </span>
                    <span className="font-serif text-[22px] tabular-nums">
                      {formatCurrency(estimatedTotal)}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-[#656058] font-light leading-relaxed">
                  Direct studio reservation — no payment information is requested during checkout.
                </p>

                <div className="flex flex-col gap-2.5">
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="h-12 w-full rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] text-[11px] font-bold tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="h-10 w-full rounded-full bg-[#FFFFFF] hover:bg-[#E9E2FF] text-[#171629] border border-[#E4E0F0] text-[10px] font-bold tracking-[0.14em] uppercase flex items-center justify-center transition-colors"
                  >
                    View Full Shopping Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
