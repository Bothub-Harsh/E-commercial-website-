import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnimatedBackground } from './playground/AnimatedBackground';
import { MagneticButton } from './playground/MagneticButton';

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
    <section className="relative bg-[#E9E2FF] py-20 md:py-28 px-6 overflow-hidden">
      <AnimatedBackground variant="lavender" interactiveGlow={false} />

      <div className="relative z-10 max-w-[780px] mx-auto text-center rounded-[32px] bg-[#FFFFFF]/82 backdrop-blur-xl border border-[#FFFFFF] p-10 md:p-14 shadow-[0_28px_80px_-32px_rgba(66,99,255,0.3)]">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#171629] text-[#C5F85C] text-[10px] font-bold tracking-[0.18em] uppercase mb-5">
          <Sparkles className="w-3 h-3" />
          Drop Alerts
        </span>
        <h2 className="font-display font-bold text-[36px] md:text-[50px] leading-[1.04] text-[#171629]">
          First Access to Every <span className="text-electric-gradient">New Drop</span>
        </h2>
        <p className="text-[14px] md:text-[15px] text-[#5C5975] mt-4 max-w-md mx-auto leading-relaxed">
          Join our creative studio dispatch for interactive previews, small-batch releases, and courtesy code{' '}
          <strong className="text-[#171629]">WELCOME10</strong>.
        </p>

        {status === 'subscribed' || status === 'exists' ? (
          <div className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C5F85C] text-[#171629] text-[12px] font-bold tracking-[0.1em] uppercase">
            <Check className="w-4 h-4" strokeWidth={2.5} />
            {status === 'exists' ? 'You’re already on the drop list!' : 'Welcome to the playground list!'}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-9 max-w-md mx-auto" noValidate>
            <div className="flex flex-col sm:flex-row gap-2.5 p-2 rounded-full bg-[#F5F2FF] border border-[#E4E0F0] focus-within:border-[#4263FF]">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="you@studio.com"
                className="flex-1 bg-transparent text-[14px] text-[#171629] placeholder:text-[#858078] focus:outline-none px-4 py-2.5"
              />
              <MagneticButton>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#171629] hover:bg-[#4263FF] text-[#FFFFFF] text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  Join
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </MagneticButton>
            </div>
            {status === 'error' && (
              <p className="text-[12px] text-[#FF4FA3] font-medium mt-2.5">
                Please enter a valid email address.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
