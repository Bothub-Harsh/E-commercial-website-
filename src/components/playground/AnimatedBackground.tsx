import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface AnimatedBackgroundProps {
  variant?: 'midnight' | 'lavender' | 'light';
  interactiveGlow?: boolean;
  className?: string;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  variant = 'midnight',
  interactiveGlow = true,
  className = '',
}) => {
  const [canTrack, setCanTrack] = useState(false);
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 70, damping: 24 });
  const sy = useSpring(my, { stiffness: 70, damping: 24 });

  useEffect(() => {
    if (!interactiveGlow) return;
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanTrack(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      fine.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, [interactiveGlow]);

  useEffect(() => {
    if (!canTrack) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx.set((e.clientX / window.innerWidth) * 100);
      my.set((e.clientY / window.innerHeight) * 100);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [canTrack, mx, my]);

  const glowBg = useTransform(
    [sx, sy],
    ([x, y]) =>
      variant === 'midnight'
        ? `radial-gradient(520px circle at ${x}% ${y}%, rgba(66,99,255,0.22), rgba(255,79,163,0.10) 40%, transparent 70%)`
        : `radial-gradient(480px circle at ${x}% ${y}%, rgba(139,92,246,0.14), rgba(66,99,255,0.06) 45%, transparent 72%)`,
  );

  if (variant === 'midnight') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[460px] h-[460px] bg-[#4263FF]/38 blur-[110px] animate-blob" />
        <div className="absolute top-12 -right-24 w-[420px] h-[420px] bg-[#FF4FA3]/30 blur-[120px] animate-blob-delayed" />
        <div className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] bg-[#8B5CF6]/32 blur-[125px] animate-blob" />
        <div className="absolute bottom-10 right-1/4 w-[240px] h-[240px] bg-[#C5F85C]/18 blur-[95px] animate-blob-delayed" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(233,226,255,0.6) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        {canTrack && <motion.div className="absolute inset-0" style={{ background: glowBg }} />}
      </div>
    );
  }

  if (variant === 'lavender') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
        <div className="absolute -top-24 right-0 w-[400px] h-[400px] bg-[#8B5CF6]/18 blur-[100px] animate-blob" />
        <div className="absolute -bottom-24 left-10 w-[380px] h-[380px] bg-[#FF4FA3]/12 blur-[100px] animate-blob-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-[#C5F85C]/18 blur-[90px]" />
        {canTrack && <motion.div className="absolute inset-0" style={{ background: glowBg }} />}
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <div className="absolute top-0 right-10 w-[320px] h-[320px] bg-[#E9E2FF]/65 blur-[95px] animate-blob" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#4263FF]/8 blur-[95px] animate-blob-delayed" />
      {canTrack && <motion.div className="absolute inset-0" style={{ background: glowBg }} />}
    </div>
  );
};
