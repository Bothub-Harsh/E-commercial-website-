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
            The Maison · Est. 1994
          </p>
          <h1 className="font-serif text-[46px] md:text-[66px] leading-[1.04] text-[#252522]">
            Crafted for Rooms Meant to Outlast Trends
          </h1>
          <p className="mt-6 text-[16px] leading-[1.8] text-[#656058] font-light max-w-2xl">
            Harrow &amp; Vale began in Bloomsbury as an archive of honest domestic tools—turned brass sconces, thrown stoneware vessels, heavy Belgian flax, and vegetable-tanned travel goods. Thirty-two editions later, our mandate remains unchanged: fewer things, made with far deeper attention.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="mt-14 aspect-[16/9] max-h-[620px] overflow-hidden border border-[#DDD5C4] bg-[#EDE6D7]"
        >
          <img
            src="/images/banner-craft.jpg"
            alt="Ceramic workshop at Harrow & Vale partner studio"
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
              <h3 className="font-serif text-[28px] mt-2">Shigaraki Clay &amp; Porcelain</h3>
              <p className="text-[13px] leading-[1.8] text-[#D5D1C8] mt-3 font-light">
                Mineral-rich stoneware fired at high temperatures produces soft matte ivory glazes punctuated by natural iron flecks and watertight interiors.
              </p>
            </div>
            <div>
              <span className="font-serif text-[28px] text-[#D9C7A3] tabular-nums">II.</span>
              <h3 className="font-serif text-[28px] mt-2">Unlacquered Brass &amp; Bronze</h3>
              <p className="text-[13px] leading-[1.8] text-[#D5D1C8] mt-3 font-light">
                We deliberately decline synthetic lacquer coatings. Over years of touch and shifting light, every lamp and taper holder acquires an unmistakable honeyed patina.
              </p>
            </div>
            <div>
              <span className="font-serif text-[28px] text-[#D9C7A3] tabular-nums">III.</span>
              <h3 className="font-serif text-[28px] mt-2">Flax, Merino &amp; Saddle Hide</h3>
              <p className="text-[13px] leading-[1.8] text-[#D5D1C8] mt-3 font-light">
                Shuttle-loomed Kortrijk linen, traceable Scottish Border lambswool, and bark-tanned Tuscan hides selected for quiet drape and generational strength.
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
              src="/images/editorial-living.jpg"
              alt="Harrow & Vale London apartment interior"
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
                city: 'London',
                role: 'Flagship & Dispatch Desk',
                addr: '24 Museum Street, Bloomsbury, WC1A 1JT',
                hours: 'Mon–Sat · 10:00 – 18:30',
              },
              {
                city: 'Kyoto',
                role: 'Ceramics & Tea Salon',
                addr: '412 Nakagyo-ku, Teramachi-dori',
                hours: 'Tue–Sun · 11:00 – 19:00',
              },
              {
                city: 'Milan',
                role: 'Lighting & Leather Archive',
                addr: 'Via Brera 28, Cortile Interno',
                hours: 'By Appointment · Mon–Sat',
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
