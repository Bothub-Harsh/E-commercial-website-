import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { AnimatedBackground } from './playground/AnimatedBackground';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#171629] text-[#FFFFFF] pt-20 pb-12 overflow-hidden no-print">
      <AnimatedBackground variant="midnight" interactiveGlow={false} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        {/* Oversized wordmark banner */}
        <div className="pb-14 border-b border-[#E9E2FF]/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.16em] uppercase mb-4">
              <Sparkles className="w-3 h-3" />
              Interactive Design House
            </span>
            <p className="font-display font-bold text-[44px] sm:text-[64px] lg:text-[82px] leading-[0.9] tracking-[-0.04em] text-lime-gradient">
              VOLT &amp; CORE
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-electric-gradient text-[#FFFFFF] text-[12px] font-bold tracking-[0.14em] uppercase hover:opacity-92 transition-opacity self-start lg:self-auto"
          >
            Explore All Drops
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="py-14 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-[#E9E2FF]/15">
          <div className="md:col-span-4 space-y-4">
            <p className="text-[14px] text-[#E9E2FF]/75 leading-relaxed max-w-sm font-light">
              A futuristic 3D electronics showroom featuring flagship smartphones, creator laptops, lossless audio, cameras, gaming gear, monitors, and smart home hardware.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-full border border-[#E9E2FF]/20 text-[10px] tracking-[0.14em] uppercase text-[#C5F85C]">
                Bengaluru
              </span>
              <span className="px-3 py-1 rounded-full border border-[#E9E2FF]/20 text-[10px] tracking-[0.14em] uppercase text-[#FF4FA3]">
                Mumbai
              </span>
              <span className="px-3 py-1 rounded-full border border-[#E9E2FF]/20 text-[10px] tracking-[0.14em] uppercase text-[#8B5CF6]">
                New Delhi
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#C5F85C] mb-4">
              Collections
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[12px] text-[#E9E2FF]/80">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link to={`/collections/${col.slug}`} className="hover:text-[#C5F85C] transition-colors">
                    {col.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#FF4FA3] mb-4">
              Navigate
            </p>
            <ul className="space-y-2.5 text-[13px] text-[#E9E2FF]/80">
              <li><Link to="/shop" className="hover:text-[#FFFFFF]">All Products</Link></li>
              <li><Link to="/story" className="hover:text-[#FFFFFF]">Our Story</Link></li>
              <li><Link to="/wishlist" className="hover:text-[#FFFFFF]">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-[#FFFFFF]">Shopping Bag</Link></li>
              <li><Link to="/admin" className="hover:text-[#C5F85C]">Admin Studio</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-[13px] text-[#E9E2FF]/75">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4263FF] mb-4">
              Direct Concierge
            </p>
            <p>100ft Road, Indiranagar, Bengaluru</p>
            <p>support@voltandcore.in</p>
            <p className="text-[12px] text-[#C5F85C] pt-2">
              ✓ No payment gateway or card details required at checkout.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E9E2FF]/55">
          <p>© {CURRENT_YEAR} Volt &amp; Core Electronics. Built as an interactive 3D tech store.</p>
          <p>Three.js · Framer Motion · React 19</p>
        </div>
      </div>
    </footer>
  );
};
