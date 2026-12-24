import React from 'react';
import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../data/collections';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#252522] text-[#F1EBDD] pt-20 pb-12 no-print">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F1EBDD]/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <span className="font-serif text-[30px] tracking-[0.22em] text-[#F8F5EF] block leading-none">
                HARROW <span className="text-[#B49A68] font-light">&amp;</span> VALE
              </span>
              <span className="text-[9px] tracking-[0.34em] uppercase text-[#A6A096] block mt-2">
                Established 1994 · Objects for Quiet Living
              </span>
            </Link>
            <p className="text-[13px] text-[#C5BEB1] leading-relaxed font-light max-w-sm">
              Architectural homeware, wheel-thrown ceramics, unlacquered brass lighting, and fine woven linens created in enduring dialogue with independent workshops.
            </p>
            <div className="w-12 h-[1px] bg-[#B49A68]/70" />
            <p className="text-[11px] tracking-[0.12em] text-[#A6A096]">
              London · Kyoto · Milan
            </p>
          </div>

          {/* Collections */}
          <div className="md:col-span-3 md:pl-6">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68] mb-5">
              Collections
            </p>
            <ul className="space-y-3 text-[13px] font-light text-[#D9D3C7]">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    to={`/collections/${col.slug}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {col.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison & Client Care */}
          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68] mb-5">
              Maison
            </p>
            <ul className="space-y-3 text-[13px] font-light text-[#D9D3C7]">
              <li>
                <Link to="/shop" className="hover:text-[#FFFFFF] transition-colors">
                  All Objects
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-[#FFFFFF] transition-colors">
                  Our Heritage
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#FFFFFF] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#FFFFFF] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#FFFFFF] transition-colors">
                  Atelier Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Studios */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B49A68] mb-5">
              Showrooms
            </p>
            <div className="space-y-4 text-[12px] font-light text-[#C5BEB1] leading-relaxed">
              <div>
                <p className="text-[#F8F5EF] tracking-[0.06em] uppercase text-[10px] mb-0.5">
                  London Flagship
                </p>
                <p>24 Museum Street, Bloomsbury, WC1A 1JT</p>
              </div>
              <div>
                <p className="text-[#F8F5EF] tracking-[0.06em] uppercase text-[10px] mb-0.5">
                  Kyoto Salon
                </p>
                <p>412 Nakagyo-ku, Teramachi-dori</p>
              </div>
              <div>
                <p className="text-[#F8F5EF] tracking-[0.06em] uppercase text-[10px] mb-0.5">
                  Concierge Desk
                </p>
                <p>concierge@harrowandvale.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9E978C] tracking-[0.06em]">
          <p>© {CURRENT_YEAR} Harrow &amp; Vale. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Direct Reservation Checkout — USD ($)</span>
            <span className="hidden sm:inline text-[#B49A68]">•</span>
            <span>Archival Packaging</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
