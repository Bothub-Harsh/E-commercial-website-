import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Printer, ArrowRight, LayoutDashboard } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatDate } from '../utils/format';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById } = useStore();
  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return (
      <div className="max-w-lg mx-auto px-6 py-28 text-center">
        <h1 className="font-serif text-[40px] text-[#252522]">Order Reference Not Found</h1>
        <p className="text-[14px] text-[#656058] mt-3 font-light">
          Please check your confirmation reference or return to the storefront.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block px-8 py-4 bg-[#252522] text-[#F8F5EF] text-[11px] tracking-[0.18em] uppercase"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF] py-14 md:py-22 px-6">
      <div className="max-w-[820px] mx-auto rounded-[28px] bg-[#FFFFFF] border border-[#E4E0F0] p-8 md:p-14 print-only-clean shadow-[0_24px_70px_-30px_rgba(23,22,41,0.18)]">
        <div className="text-center pb-10 border-b border-[#E4E0F0]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#C5F85C] text-[#171629] flex items-center justify-center mb-5">
            <Check className="w-6 h-6" strokeWidth={2.4} />
          </div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68]">
            Order Confirmed
          </p>
          <h1 className="font-serif text-[40px] md:text-[50px] leading-[1.08] text-[#252522] mt-2">
            Thank You, {order.address.fullName.split(' ')[0]}
          </h1>
          <p className="text-[14px] text-[#656058] mt-3 font-light max-w-md mx-auto leading-relaxed">
            Your order has been received by our Bloomsbury studio desk. No payment was collected online; dispatch coordination details will follow at{' '}
            <span className="text-[#252522]">{order.address.email}</span>.
          </p>

          <div className="mt-7 inline-flex flex-wrap justify-center gap-6 px-6 py-3.5 bg-[#F1EBDD] border border-[#DDD5C4] text-[11px] tracking-[0.14em] uppercase">
            <span>
              Reference: <strong className="text-[#252522] tabular-nums">{order.orderNumber}</strong>
            </span>
            <span className="text-[#C9BFAA]">|</span>
            <span>
              Date: <strong className="text-[#252522]">{formatDate(order.createdAt)}</strong>
            </span>
            <span className="text-[#C9BFAA]">|</span>
            <span>
              Status: <strong className="text-[#263C32]">{order.status}</strong>
            </span>
          </div>
        </div>

        {/* Address Grid */}
        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 gap-8 border-b border-[#DDD5C4] text-[13px]">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078] mb-2">
              Delivery Recipient
            </p>
            <p className="text-[#252522] font-medium">{order.address.fullName}</p>
            <p className="text-[#656058] font-light mt-1">
              {order.address.street}
              {order.address.apartment ? `, ${order.address.apartment}` : ''}
            </p>
            <p className="text-[#656058] font-light">
              {order.address.city}, {order.address.state} {order.address.postalCode}
            </p>
            <p className="text-[#656058] font-light">{order.address.country}</p>
            <p className="text-[#656058] font-light mt-1.5">{order.address.phone}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078] mb-2">
              Studio Notes
            </p>
            {order.address.deliveryNotes ? (
              <p className="text-[#656058] font-light leading-relaxed mb-3">
                <strong className="text-[#252522] font-normal">Courier:</strong>{' '}
                {order.address.deliveryNotes}
              </p>
            ) : (
              <p className="text-[#656058] font-light mb-3">Standard white-glove presentation and courier delivery.</p>
            )}
            {order.address.giftMessage && (
              <div className="p-3 bg-[#F8F5EF] border border-[#DDD5C4] italic font-serif text-[16px] text-[#3B3A35]">
                &ldquo;{order.address.giftMessage}&rdquo;
              </div>
            )}
          </div>
        </div>

        {/* Itemized Table */}
        <div className="py-8 border-b border-[#DDD5C4]">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#858078] mb-5">
            Reserved Objects
          </p>
          <ul className="divide-y divide-[#DDD5C4]/80">
            {order.items.map((item) => (
              <li key={`${item.productId}-${item.finish}`} className="py-4 first:pt-0 flex items-center gap-4">
                <div className="w-16 h-20 bg-[#EDE6D7] border border-[#DDD5C4] shrink-0 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-[20px] text-[#252522] leading-snug">{item.name}</p>
                  <p className="text-[12px] text-[#656058]">
                    {item.finish} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-[14px] text-[#252522] tabular-nums">
                  {formatCurrency(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Totals */}
        <div className="pt-6 pb-8 space-y-2 text-[13px] max-w-xs ml-auto">
          <div className="flex justify-between text-[#656058]">
            <span>Subtotal</span>
            <span className="tabular-nums text-[#252522]">{formatCurrency(order.subtotal)}</span>
          </div>
          {order.courtesyDiscount > 0 && (
            <div className="flex justify-between text-[#263C32]">
              <span>Courtesy Allowance</span>
              <span className="tabular-nums">−{formatCurrency(order.courtesyDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between text-[#656058]">
            <span>Courier Delivery</span>
            <span className="tabular-nums text-[#252522]">
              {order.shippingFee === 0 ? 'Complimentary' : formatCurrency(order.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between pt-3 border-t border-[#C9BFAA] items-baseline">
            <span className="text-[11px] tracking-[0.18em] uppercase text-[#252522]">Total</span>
            <span className="font-serif text-[28px] text-[#252522] tabular-nums">
              {formatCurrency(order.total)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-6 border-t border-[#DDD5C4] flex flex-wrap items-center justify-between gap-4 no-print">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-5 py-3 border border-[#C9BFAA] hover:border-[#252522] text-[10px] tracking-[0.18em] uppercase text-[#252522] inline-flex items-center gap-2 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" strokeWidth={1.4} />
              Print Receipt
            </button>
            <Link
              to="/admin"
              className="px-5 py-3 border border-[#263C32]/30 text-[#263C32] hover:bg-[#263C32] hover:text-[#F8F5EF] text-[10px] tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5" strokeWidth={1.4} />
              Manage in Admin
            </Link>
          </div>

          <Link
            to="/shop"
            className="px-7 py-3 rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] text-[10px] font-bold tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-colors"
          >
            Continue Shopping
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
          </Link>
        </div>
      </div>
    </div>
  );
};
