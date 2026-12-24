import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const NewsletterSection: React.FC = () => {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed' | 'exists'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    const res = subscribeNewsletter(trimmed);
    setStatus(res.alreadySubscribed ? 'exists' : 'subscribed');
    setEmail('');
  };

  return (
    <section className="bg-[#F1EBDD] border-y border-[#DDD5C4] py-20 md:py-24 px-6">
      <div className="max-w-[680px] mx-auto text-center">
        <p className="text-[10px] tracking-[0.26em] uppercase text-[#B49A68] mb-4">
          The Quarterly Dispatch
        </p>
        <h2 className="font-serif text-[36px] md:text-[46px] leading-[1.1] text-[#252522]">
          Notes on Quiet Objects &amp; New Editions
        </h2>
        <p className="text-[14px] text-[#656058] mt-4 font-light leading-relaxed max-w-md mx-auto">
          Receive quiet seasonal letters from our London, Kyoto, and Milan studios—private release previews and essays on enduring craft.
        </p>

        {status === 'subscribed' || status === 'exists' ? (
          <div className="mt-9 inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#263C32] text-[#F8F5EF] text-[12px] tracking-[0.12em] uppercase">
            <Check className="w-4 h-4 text-[#B49A68]" strokeWidth={1.6} />
            {status === 'exists'
              ? 'You are already inscribed in the journal.'
              : 'Thank you — your place in the dispatch is confirmed.'}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-9 max-w-md mx-auto" noValidate>
            <div className="flex items-stretch border-b border-[#252522]/60 focus-within:border-[#263C32] pb-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent text-[14px] text-[#252522] placeholder:text-[#858078] focus:outline-none py-2 pr-4"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#263C32] transition-colors px-2 shrink-0"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>
            {status === 'error' && (
              <p className="text-[12px] text-[#7A342E] mt-2.5 text-left">
                Please enter a valid email address.
              </p>
            )}
            <p className="text-[11px] text-[#858078] mt-3 font-light">
              Uncluttered correspondence, sent four times a year. Courtesy code <span className="text-[#252522]">WELCOME10</span> available in bag.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
