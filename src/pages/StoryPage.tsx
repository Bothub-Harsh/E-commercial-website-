import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_MILESTONES } from '../data/collections';
import { NewsletterSection } from '../components/NewsletterSection';

const EASE = [0.22, 1, 0.36, 1] as const;

export const StoryPage: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF]">
      {/* Opening Hero */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 pt-16 md:pt-24 pb-16">
        <div className="max-w-3xl">
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#B49A68] mb-4">
            The Tech Lab · Est. 2021
          </p>
          <h1 className="font-display font-bold text-[46px] md:text-[66px] leading-[1.02] text-[#171629]">
            Built for Next-Gen Computing &amp; Sound
          </h1>
          <p className="mt-6 text-[16px] leading-[1.8] text-[#5C5975] max-w-2xl">
            Volt &amp; Core curates flagship smartphones, creator laptops, lossless headphones, cameras, gaming rigs, and Matter smart home hubs—paired with an interactive 3D playground and transparent INR pricing.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="mt-14 aspect-[16/9] max-h-[600px] overflow-hidden rounded-[28px] border border-[#E4E0F0] bg-[#171629]"
        >
          <img
            src="/images/electronics/laptop-desk.jpg"
            alt="Minimal modern electronics desk setup"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Materials Triad */}
      <section className="bg-playground-mesh text-[#FFFFFF] py-20 md:py-26">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="max-w-xl mb-14">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#D9C7A3] mb-3">
              Material Library
            </p>
            <h2 className="font-serif text-[38px] md:text-[48px] leading-[1.08]">
              Honest Substances That Reward Time
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 border-t border-[#F8F5EF]/20 pt-10">
            <div>
              <span className="font-serif text-[28px] text-[#D9C7A3] tabular-nums">I.</span>
              <h3 className="font-serif text-[28px] mt-2">Flagship Silicon &amp; OLED</h3>
              <p className="text-[13px] leading-[1.8] text-[#D5D1C8] mt-3 font-light">
                3nm mobile processors, desktop M-series chips, and 240Hz WOLED panels curated directly from verified brand launches.
              </p>
            </div>
            <div>
              <span className="font-serif text-[28px] text-[#D9C7A3] tabular-nums">II.</span>
              <h3 className="font-serif text-[28px] mt-2">Lossless Acoustics &amp; Optics</h3>
              <p className="text-[13px] leading-[1.8] text-[#D5D1C8] mt-3 font-light">
                Adaptive noise-cancelling headphones, spatial smart hubs, and full-frame mirrorless cameras built for creators.
              </p>
            </div>
            <div>
              <span className="font-serif text-[28px] text-[#D9C7A3] tabular-nums">III.</span>
              <h3 className="font-serif text-[28px] mt-2">Official India Warranty</h3>
              <p className="text-[13px] leading-[1.8] text-[#D5D1C8] mt-3 font-light">
                Every unit ships sealed with valid Indian manufacturer warranty, clear MRP savings, and insured express dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Split Editorial & Timeline */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 aspect-[3/2] overflow-hidden border border-[#DDD5C4] bg-[#EDE6D7]">
            <img
              src="/images/electronics/monitor.jpg"
              alt="Modern developer and creator monitor setup"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-3">
              Chronology
            </p>
            <h2 className="font-serif text-[38px] md:text-[46px] text-[#252522] mb-8">
              Three Decades of Quiet Craft
            </h2>
            <div className="divide-y divide-[#DDD5C4] border-y border-[#DDD5C4]">
              {BRAND_MILESTONES.map((m) => (
                <div key={m.year} className="py-6 flex gap-6 items-baseline">
                  <span className="font-serif text-[28px] text-[#263C32] tabular-nums shrink-0 w-16">
                    {m.year}
                  </span>
                  <div>
                    <h3 className="font-serif text-[22px] text-[#252522]">{m.title}</h3>
                    <p className="text-[13px] text-[#656058] mt-1.5 leading-relaxed font-light">
                      {m.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Showrooms */}
      <section className="bg-[#F1EBDD] border-t border-[#DDD5C4] py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#C9BFAA]">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-2">
                Visit Us
              </p>
              <h2 className="font-serif text-[36px] md:text-[44px] text-[#252522]">
                Global Showrooms
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32]"
            >
              Browse the Archive
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                city: 'Bengaluru',
                role: 'Flagship Experience Lab',
                addr: '100ft Road, Indiranagar, Bengaluru 560038',
                hours: 'Mon–Sun · 10:30 – 21:00',
              },
              {
                city: 'Mumbai',
                role: 'Audio & Camera Lounge',
                addr: 'Pali Hill Road, Bandra West, Mumbai 400050',
                hours: 'Mon–Sun · 11:00 – 21:00',
              },
              {
                city: 'New Delhi',
                role: 'Gaming & Express Hub',
                addr: 'Greater Kailash II, New Delhi 110048',
                hours: 'Mon–Sat · 10:30 – 20:30',
              },
            ].map((s) => (
              <div key={s.city} className="space-y-2 border-l border-[#B49A68] pl-5">
                <p className="font-serif text-[30px] text-[#252522] leading-none">{s.city}</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#656058] pt-1">
                  {s.role}
                </p>
                <p className="text-[13px] text-[#252522] font-light pt-2">{s.addr}</p>
                <p className="text-[12px] text-[#858078] font-light">{s.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
};
