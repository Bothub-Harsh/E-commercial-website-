import React, { Suspense, lazy, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Move, RotateCcw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { AnimatedBackground } from './AnimatedBackground';
import { FloatingProduct } from './FloatingProduct';
import { MagneticButton } from './MagneticButton';

const Sculpture3DCanvas = lazy(() =>
  import('./Sculpture3DCanvas').then((m) => ({ default: m.Sculpture3DCanvas })),
);

const EASE = [0.22, 1, 0.36, 1] as const;

export const InteractiveHero: React.FC = () => {
  const { products } = useStore();
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [hasDraggedCard, setHasDraggedCard] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const phone = products.find((p) => p.id === 'e-iphone-16-pro') ?? products[0];
  const laptop = products.find((p) => p.id === 'e-macbook-m4') ?? products[1];
  const audio = products.find((p) => p.id === 'e-sony-xm5') ?? products[2];

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 100, damping: 24 });
  const sy = useSpring(py, { stiffness: 100, damping: 24 });

  const layer1X = useTransform(sx, [-1, 1], [-18, 18]);
  const layer1Y = useTransform(sy, [-1, 1], [-14, 14]);
  const layer2X = useTransform(sx, [-1, 1], [22, -22]);
  const layer2Y = useTransform(sy, [-1, 1], [16, -16]);
  const layer3X = useTransform(sx, [-1, 1], [-12, 12]);
  const layer3Y = useTransform(sy, [-1, 1], [14, -14]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroExitY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    px.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    py.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-playground-mesh text-[#FFFFFF] overflow-hidden min-h-[86vh] flex flex-col justify-between"
    >
      <AnimatedBackground variant="midnight" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 lg:px-12 pt-10 pb-16 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center flex-1">
        {/* Left Oversized Creative Typography */}
        <motion.div
          style={{ y: heroExitY, opacity: heroFade }}
          className="lg:col-span-6 space-y-7 relative z-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-dark text-[11px] font-medium tracking-[0.16em] uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-[#C5F85C] animate-pulse" />
            <span className="text-[#E9E2FF]">Next-Gen Tech · Interactive 3D Store</span>
          </motion.div>

          <h1 className="font-display font-bold text-[52px] sm:text-[68px] xl:text-[84px] leading-[0.94] tracking-[-0.04em]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.05, ease: EASE }}
                className="block"
              >
                Future Tech
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
                className="block text-lime-gradient"
              >
                <span className="font-accent italic font-normal text-[1.08em] pr-2">Built</span>
                to Play
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
                className="flex flex-wrap items-baseline gap-3"
              >
                <span>With.</span>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FF4FA3] text-[#FFFFFF] text-[12px] font-bold tracking-[0.16em] uppercase -translate-y-2 align-middle">
                  12 Categories
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: EASE }}
            className="text-[15px] md:text-[17px] leading-[1.68] text-[#E9E2FF]/85 font-light max-w-lg"
          >
            Spin our real-time 3D WebGL core, drag floating smartphones, laptops &amp; audio gear, compare specs side-by-side, and shop flagship electronics in INR.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.44, ease: EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#C5F85C] hover:bg-[#FFFFFF] text-[#171629] text-[12px] font-bold tracking-[0.14em] uppercase transition-colors shadow-[0_14px_40px_-10px_rgba(197,248,92,0.5)]"
              >
                Shop the Drop
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#playground"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full glass-dark hover:border-[#FF4FA3] text-[#FFFFFF] text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#FF4FA3]" fill="#FF4FA3" />
                Enter Playground
              </a>
            </MagneticButton>
          </motion.div>

          {/* Compact stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.56 }}
            className="pt-6 border-t border-[#E9E2FF]/15 flex flex-wrap gap-8 text-[12px]"
          >
            <div>
              <p className="font-display text-[24px] font-bold text-[#FFFFFF] tabular-nums leading-none">12</p>
              <p className="text-[#E9E2FF]/65 text-[11px] mt-1">Tech Categories</p>
            </div>
            <div>
              <p className="font-display text-[24px] font-bold text-[#C5F85C] tabular-nums leading-none">₹</p>
              <p className="text-[#E9E2FF]/65 text-[11px] mt-1">INR Transparent Pricing</p>
            </div>
            <div>
              <p className="font-display text-[24px] font-bold text-[#FF4FA3] tabular-nums leading-none">100%</p>
              <p className="text-[#E9E2FF]/65 text-[11px] mt-1">Official Brand Warranty</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Interactive 3D Sculpture + Draggable Floating Real Product Cards */}
        <div ref={stageRef} className="lg:col-span-6 relative h-[460px] sm:h-[540px] lg:h-[620px]">
          {/* Real-time Three.js WebGL 3D geometric art piece */}
          <div className="absolute inset-0 z-0">
            <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><div className="w-60 h-60 rounded-full bg-electric-gradient opacity-50 blur-2xl animate-blob" /></div>}>
              <Sculpture3DCanvas variant="hero" />
            </Suspense>
          </div>

          {/* Floating Hint / Reset Pill */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 lg:left-auto lg:right-4 lg:translate-x-0 z-30 flex items-center gap-2">
            <div className="glass-dark px-3.5 py-1.5 rounded-full flex items-center gap-2 text-[10px] tracking-[0.14em] uppercase text-[#E9E2FF]">
              <Move className="w-3 h-3 text-[#C5F85C]" strokeWidth={1.8} />
              Hold &amp; drag cards or 3D knot
            </div>
            {hasDraggedCard && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => {
                  setResetSignal((s) => s + 1);
                  setHasDraggedCard(false);
                }}
                className="px-3 py-1.5 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-1 hover:bg-[#FFFFFF] transition-colors"
              >
                <RotateCcw className="w-3 h-3" strokeWidth={2.2} />
                Reset
              </motion.button>
            )}
          </div>

          {/* Floating Product Plate 1 */}
          {phone && (
            <motion.div
              style={{ x: layer1X, y: layer1Y }}
              className="absolute top-8 left-0 sm:left-4 z-10 w-[132px] sm:w-[162px] lg:w-[178px]"
            >
              <FloatingProduct
                product={phone}
                amplitude={11}
                duration={6.2}
                baseRotate={-6}
                badgeColor="lime"
                dragConstraints={stageRef}
                onDragMoved={() => setHasDraggedCard(true)}
                resetSignal={resetSignal}
              />
            </motion.div>
          )}

          {/* Floating Product Plate 2 */}
          {laptop && (
            <motion.div
              style={{ x: layer2X, y: layer2Y }}
              className="absolute bottom-6 right-0 sm:right-2 z-10 w-[138px] sm:w-[168px] lg:w-[186px]"
            >
              <FloatingProduct
                product={laptop}
                amplitude={13}
                duration={7.4}
                delay={0.6}
                baseRotate={5}
                badgeColor="pink"
                dragConstraints={stageRef}
                onDragMoved={() => setHasDraggedCard(true)}
                resetSignal={resetSignal}
              />
            </motion.div>
          )}

          {/* Floating Product Plate 3 (tablet/desktop) */}
          {audio && (
            <motion.div
              style={{ x: layer3X, y: layer3Y }}
              className="hidden sm:block absolute bottom-2 left-8 lg:left-14 z-10 w-[136px] lg:w-[150px]"
            >
              <FloatingProduct
                product={audio}
                amplitude={9}
                duration={5.8}
                delay={1.1}
                baseRotate={-4}
                badgeColor="blue"
                dragConstraints={stageRef}
                onDragMoved={() => setHasDraggedCard(true)}
                resetSignal={resetSignal}
              />
            </motion.div>
          )}

          {/* Draggable neon sticker */}
          <motion.div
            key={`sticker-${resetSignal}`}
            drag
            dragConstraints={stageRef}
            dragElastic={0.18}
            onDragStart={() => setHasDraggedCard(true)}
            whileDrag={{ scale: 1.12, rotate: 6 }}
            data-cursor="drag"
            className="hidden md:flex absolute top-20 right-10 z-20 cursor-grab active:cursor-grabbing w-20 h-20 rounded-full bg-electric-gradient p-[2px] shadow-[0_14px_36px_rgba(139,92,246,0.5)] select-none touch-none"
          >
            <div className="w-full h-full rounded-full bg-[#171629] flex flex-col items-center justify-center text-center leading-tight">
              <Sparkles className="w-3.5 h-3.5 text-[#C5F85C] mb-0.5" strokeWidth={1.8} />
              <span className="text-[8px] font-bold tracking-[0.16em] uppercase text-[#FFFFFF]">
                Drag<br />Me
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Expressive Marquee Strip */}
      <div className="relative z-10 border-t border-[#E9E2FF]/15 bg-[#171629]/80 backdrop-blur-md py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-10 text-[11px] font-semibold tracking-[0.22em] uppercase">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10 shrink-0">
              <span className="text-[#C5F85C]">● Flagship Smartphones</span>
              <span className="text-[#FFFFFF]">M4 Creator Laptops</span>
              <span className="text-[#FF4FA3]">✦ Lossless ANC Audio</span>
              <span className="text-[#E9E2FF]">4K 240Hz OLED Monitors</span>
              <span className="text-[#4263FF]">◆ Mirrorless Cameras</span>
              <span className="text-[#FFFFFF]">No Payment Needed at Checkout</span>
              <span className="text-[#C5F85C]">● Pro Gaming Gear</span>
              <span className="text-[#FF4FA3]">✦ Smart Home &amp; Wearables</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
