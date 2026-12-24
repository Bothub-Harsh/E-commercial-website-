import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { DeliveryAddress } from '../types';
import { formatCurrency } from '../utils/format';

const COUNTRIES = [
  'United Kingdom',
  'United States',
  'France',
  'Italy',
  'Denmark',
  'Germany',
  'Switzerland',
  'Japan',
  'Canada',
  'Australia',
  'India',
];

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    getProductById,
    cartSubtotal,
    courtesyDiscount,
    courtesyCode,
    settings,
    placeOrder,
  } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState<DeliveryAddress>({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United Kingdom',
    deliveryNotes: '',
    giftMessage: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryAddress, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const threshold = settings.complimentaryShippingThreshold;
  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= threshold ? 0 : settings.standardShippingFee;
  const total = Math.max(0, cartSubtotal - courtesyDiscount + shippingFee);

  const updateField = (key: keyof DeliveryAddress, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof DeliveryAddress, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter the recipient’s full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) next.phone = 'Please provide a contact telephone number.';
    if (!form.street.trim()) next.street = 'Street address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State or region is required.';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      const order = placeOrder(form);
      navigate(`/order-confirmation/${order.orderNumber}`);
    }, 360);
  };

  if (cart.length === 0 && !submitting) {
    return (
      <div className="max-w-lg mx-auto px-6 py-28 text-center">
        <h1 className="font-serif text-[40px] text-[#252522]">No Items to Reserve</h1>
        <p className="text-[14px] text-[#656058] mt-3 font-light">
          Add objects from our archive to your bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block px-8 py-4 bg-[#252522] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase"
        >
          Browse Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF] py-12 md:py-18">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 lg:px-12">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#656058] hover:text-[#252522] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.4} />
          Return to Shopping Bag
        </Link>

        <div className="pb-8 border-b border-[#DDD5C4]">
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
            Direct Studio Order
          </p>
          <h1 className="font-serif text-[40px] md:text-[52px] leading-none text-[#252522]">
            Checkout &amp; Delivery
          </h1>
          <p className="text-[13px] text-[#656058] mt-3 font-light max-w-2xl">
            Complete your contact and delivery address below. No online payment or payment method is required at this stage — your order will be registered and confirmed immediately.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" noValidate>
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-10">
            {/* Section 1: Contact */}
            <fieldset className="space-y-5">
              <legend className="flex items-center gap-3 w-full pb-3 border-b border-[#DDD5C4]">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#B49A68]">01</span>
                <span className="font-serif text-[26px] text-[#252522]">Contact Details</span>
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Eleanor Whitfield"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.fullName ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.fullName && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="client@example.com"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.email ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.email && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Telephone *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+44 20 7946 0000"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.phone ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.phone}</p>}
                </div>
              </div>
            </fieldset>

            {/* Section 2: Delivery Address */}
            <fieldset className="space-y-5">
              <legend className="flex items-center gap-3 w-full pb-3 border-b border-[#DDD5C4]">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#B49A68]">02</span>
                <span className="font-serif text-[26px] text-[#252522]">Delivery Address</span>
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="street" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Street Address *
                  </label>
                  <input
                    id="street"
                    type="text"
                    value={form.street}
                    onChange={(e) => updateField('street', e.target.value)}
                    placeholder="14 Montpelier Square"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.street ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.street && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.street}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="apartment" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Apartment, Suite, or Floor (Optional)
                  </label>
                  <input
                    id="apartment"
                    type="text"
                    value={form.apartment}
                    onChange={(e) => updateField('apartment', e.target.value)}
                    placeholder="Flat 2B"
                    className="w-full h-12 px-4 bg-[#FFFFFF] border border-[#C9BFAA] text-[14px] focus:outline-none focus:border-[#263C32]"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    City *
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="London"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.city ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.city && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="state" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    State / Region *
                  </label>
                  <input
                    id="state"
                    type="text"
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    placeholder="Greater London"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.state ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.state && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="postalCode" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Postal Code *
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    placeholder="SW7 1JU"
                    className={`w-full h-12 px-4 bg-[#FFFFFF] border text-[14px] focus:outline-none focus:border-[#263C32] ${
                      errors.postalCode ? 'border-[#7A342E]' : 'border-[#C9BFAA]'
                    }`}
                  />
                  {errors.postalCode && <p className="text-[11px] text-[#7A342E] mt-1.5">{errors.postalCode}</p>}
                </div>

                <div>
                  <label htmlFor="country" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Country
                  </label>
                  <select
                    id="country"
                    value={form.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    className="w-full h-12 px-4 bg-[#FFFFFF] border border-[#C9BFAA] text-[14px] focus:outline-none focus:border-[#263C32]"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Section 3: Notes */}
            <fieldset className="space-y-5">
              <legend className="flex items-center gap-3 w-full pb-3 border-b border-[#DDD5C4]">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#B49A68]">03</span>
                <span className="font-serif text-[26px] text-[#252522]">Presentation &amp; Delivery Notes</span>
              </legend>

              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label htmlFor="deliveryNotes" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Courier Instructions (Optional)
                  </label>
                  <textarea
                    id="deliveryNotes"
                    rows={2}
                    value={form.deliveryNotes}
                    onChange={(e) => updateField('deliveryNotes', e.target.value)}
                    placeholder="Concierge desk details, gate code, or preferred delivery window..."
                    className="w-full p-4 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:outline-none focus:border-[#263C32]"
                  />
                </div>
                <div>
                  <label htmlFor="giftMessage" className="block text-[10px] tracking-[0.18em] uppercase text-[#656058] mb-2">
                    Hand-Inscribed Gift Card Message (Optional)
                  </label>
                  <textarea
                    id="giftMessage"
                    rows={2}
                    value={form.giftMessage}
                    onChange={(e) => updateField('giftMessage', e.target.value)}
                    placeholder="Printed on heavy ivory cotton stock and enclosed within your parcel..."
                    className="w-full p-4 bg-[#FFFFFF] border border-[#C9BFAA] text-[13px] focus:outline-none focus:border-[#263C32]"
                  />
                </div>
              </div>
            </fieldset>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 rounded-[26px] bg-[#F5F2FF] border border-[#E4E0F0] p-7 md:p-8 lg:sticky lg:top-[128px] space-y-6">
            <h2 className="font-serif text-[28px] text-[#252522] pb-4 border-b border-[#C9BFAA]">
              Order Summary
            </h2>

            <ul className="divide-y divide-[#C9BFAA]/70 max-h-[340px] overflow-y-auto pr-1">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.finish}`} className="py-4 first:pt-0 flex gap-4">
                    <div className="relative w-16 h-20 bg-[#EDE6D7] border border-[#DDD5C4] shrink-0 overflow-hidden">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-0.5 -right-0.5 bg-[#252522] text-[#F8F5EF] text-[9px] w-5 h-5 flex items-center justify-center tabular-nums">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-[18px] leading-snug text-[#252522]">{product.name}</p>
                      <p className="text-[11px] text-[#656058] mt-0.5">{item.finish}</p>
                    </div>
                    <span className="text-[13px] text-[#252522] tabular-nums shrink-0">
                      {formatCurrency(product.price * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-2.5 pt-4 border-t border-[#C9BFAA] text-[13px]">
              <div className="flex justify-between text-[#656058]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#252522]">{formatCurrency(cartSubtotal)}</span>
              </div>
              {courtesyDiscount > 0 && (
                <div className="flex justify-between text-[#263C32]">
                  <span>Courtesy Code ({courtesyCode})</span>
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
                  Order Total
                </span>
                <span className="font-serif text-[32px] text-[#252522] tabular-nums">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <div className="p-4 bg-[#F8F5EF] border border-[#C9BFAA]/80 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#263C32] shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="text-[11px] text-[#656058] leading-relaxed font-light">
                Direct reservation confirmation: no payment method or card details are collected during checkout. Our studio prepares dispatch confirmation upon receipt.
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-14 rounded-full bg-[#171629] hover:bg-[#4263FF] disabled:bg-[#858078] text-[#FFFFFF] text-[11px] font-bold tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" strokeWidth={1.4} />
              {submitting ? 'Confirming Order...' : `Confirm Order — ${formatCurrency(total)}`}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
};
