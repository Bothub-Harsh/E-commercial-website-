import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowRight, RotateCcw, GripHorizontal, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const EASE = [0.22, 1, 0.36, 1] as const;

export const InteractiveHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [hasDragged, setHasDragged] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  // Pointer parallax normalized to [-1, 1]
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const bgX = useTransform(smoothX, [-1, 1], [16, -16]);
  const bgY = useTransform(smoothY, [-1, 1], [12, -12]);
  const ringX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const ringY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const cardShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const cardShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const textShiftX = useTransform(smoothX, [-1, 1], [6, -6]);
  const textShiftY = useTransform(smoothY, [-1, 1], [4, -4]);

  // Scroll depth exit
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScrollScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const contentFade = useTransform(scrollYProgress, [0, 0.78], [1, 0.2]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleResetObjects = () => {
    setResetKey((k) => k + 1);
    setHasDragged(false);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-[#1D2E26] text-[#F8F5EF] overflow-hidden"
    >
      {/* Subtle Architectural Hairline Grid Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F8F5EF 1px, transparent 1px), linear-gradient(to bottom, #F8F5EF 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[78vh] lg:min-h-[85vh] items-stretch relative">
        {/* Left Editorial Narrative Column */}
        <motion.div
          style={{ x: textShiftX, y: textShiftY, opacity: contentFade }}
          className="lg:col-span-5 flex flex-col justify-between px-6 md:px-10 lg:px-12 py-14 md:py-20 lg:py-24 relative z-20 order-2 lg:order-1 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="flex items-center gap-4"
          >
            <span className="w-10 h-[1px] bg-[#B49A68]" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#D9C7A3]">
              Digital Showroom · Edition 32
            </span>
          </motion.div>

          <div className="my-12 lg:my-0">
            <h1 className="font-serif text-[48px] sm:text-[60px] xl:text-[76px] leading-[1.01] tracking-[-0.02em] text-[#F8F5EF]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.05, ease: EASE }}
                  className="block"
                >
                  Objects Shaped
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.16, ease: EASE }}
                  className="block"
                >
                  for <em className="italic font-light text-[#E9DFC9]">Quiet</em> Living
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
              className="mt-7 text-[14px] md:text-[15px] leading-[1.78] text-[#D7D2C6] font-light max-w-md"
            >
              Step inside our interactive atelier. Move your cursor to shift light across stone and brass, arrange objects on the plinth table, and inspect small-batch craft in close detail.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <MagneticButton>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#F8F5EF] hover:bg-[#F1EBDD] text-[#252522] text-[11px] tracking-[0.2em] uppercase transition-colors"
                >
                  Explore Archive
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </MagneticButton>
              <a
                href="#exploration-studio"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#E9DFC9] border-b border-[#B49A68]/70 pb-1 hover:text-[#FFFFFF] hover:border-[#FFFFFF] transition-colors"
              >
                <Sparkles className="w-3 h-3 text-[#B49A68]" strokeWidth={1.5} />
                Enter the Studio
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="flex items-center justify-between pt-6 border-t border-[#F8F5EF]/15 text-[10px] tracking-[0.22em] uppercase text-[#BFC5BE]"
          >
            <span>Est. 1994 · Bloomsbury</span>
            <a
              href="#curated-table"
              className="hover:text-[#D9C7A3] transition-colors flex items-center gap-2"
            >
              Arrange the Table ↓
            </a>
          </motion.div>
        </motion.div>

        {/* Right Interactive Layered Stage */}
        <div
          ref={stageRef}
          className="lg:col-span-7 relative min-h-[430px] sm:min-h-[540px] lg:min-h-full order-1 lg:order-2 overflow-hidden"
        >
          {/* Parallax Background Still Life */}
          <motion.div
            style={{ x: bgX, y: bgY, scale: imageScrollScale }}
            className="absolute -inset-6 will-change-transform"
          >
            <motion.img
              style={{ y: imageScrollY }}
              src="/images/hero-main.jpg"
              alt="Sculptural fluted stoneware vase with olive branch, aged brass taper holder, and folded cream linen on travertine"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Soft Cinematic Vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1D2E26]/65 via-[#1D2E26]/10 to-transparent hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D2E26]/55 via-transparent to-[#1D2E26]/15 lg:hidden pointer-events-none" />

          {/* Floating Parallax Brass Compass Ring */}
          <motion.div
            style={{ x: ringX, y: ringY }}
            aria-hidden="true"
            className="hidden md:flex absolute top-10 left-10 lg:top-14 lg:left-14 pointer-events-none z-10 w-36 h-36 lg:w-44 lg:h-44 items-center justify-center"
          >
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              viewBox="0 0 180 180"
              className="w-full h-full text-[#D9C7A3]/55"
            >
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="3 5"
              />
              <circle cx="90" cy="90" r="64" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <line x1="90" y1="6" x2="90" y2="20" stroke="currentColor" strokeWidth="0.8" />
              <line x1="90" y1="160" x2="90" y2="174" stroke="currentColor" strokeWidth="0.8" />
              <line x1="6" y1="90" x2="20" y2="90" stroke="currentColor" strokeWidth="0.8" />
              <line x1="160" y1="90" x2="174" y2="90" stroke="currentColor" strokeWidth="0.8" />
            </motion.svg>
            <span className="absolute text-[8px] tracking-[0.28em] uppercase text-[#F1EBDD]/80 text-center leading-relaxed">
              Quiet<br />Form
            </span>
          </motion.div>

          {/* Draggable Floating Edition Badge */}
          <motion.div
            key={`badge-${resetKey}`}
            drag
            dragConstraints={stageRef}
            dragElastic={0.12}
            dragMomentum={false}
            onDragStart={() => setHasDragged(true)}
            style={{ x: cardShiftX, y: cardShiftY }}
            whileDrag={{ scale: 1.04, zIndex: 30 }}
            data-cursor="drag"
            className="hidden sm:flex absolute top-8 right-8 z-20 cursor-grab active:cursor-grabbing bg-[#263C32]/90 backdrop-blur-md border border-[#B49A68]/60 px-4 py-2.5 items-center gap-2.5 text-[#F8F5EF] select-none touch-none"
          >
            <GripHorizontal className="w-3.5 h-3.5 text-[#B49A68]" strokeWidth={1.4} />
            <div className="leading-tight">
              <p className="text-[8px] tracking-[0.24em] uppercase text-[#D9C7A3]">Interactive Plate</p>
              <p className="text-[11px] tracking-[0.12em] uppercase">Drag to Compose</p>
            </div>
          </motion.div>

          {/* Draggable Floating Specimen Card */}
          <motion.div
            key={`specimen-${resetKey}`}
            drag
            dragConstraints={stageRef}
            dragElastic={0.14}
            dragMomentum={false}
            onDragStart={() => setHasDragged(true)}
            style={{ x: cardShiftX, y: cardShiftY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.52, ease: EASE }}
            whileDrag={{ scale: 1.03, rotate: -1.5, zIndex: 35 }}
            data-cursor="drag"
            className="hidden sm:flex absolute bottom-7 right-7 z-20 cursor-grab active:cursor-grabbing bg-[#F8F5EF]/96 backdrop-blur-md text-[#252522] border border-[#C9BFAA] p-3 items-center gap-4 max-w-[320px] select-none touch-none"
          >
            <div className="w-16 h-20 bg-[#EDE6D7] border border-[#DDD5C4] overflow-hidden shrink-0 pointer-events-none">
              <img
                src="/images/prod-vase.jpg"
                alt=""
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pr-2 min-w-0">
              <p className="text-[9px] tracking-[0.22em] uppercase text-[#B49A68] flex items-center gap-1.5">
                <GripHorizontal className="w-3 h-3" strokeWidth={1.4} />
                Specimen 01
              </p>
              <p className="font-serif text-[19px] leading-snug text-[#252522] mt-0.5">
                Alder Fluted Vase
              </p>
              <Link
                to="/product/alder-fluted-stoneware-vase"
                onPointerDown={(e) => e.stopPropagation()}
                className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#263C32] hover:underline"
              >
                Inspect Study
                <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
              </Link>
            </div>
          </motion.div>

          {/* Subtle Reset floating control when user drags hero elements */}
          {hasDragged && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleResetObjects}
              className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-7 left-7 z-30 px-3.5 py-2 bg-[#252522]/90 text-[#F8F5EF] border border-[#B49A68]/60 text-[10px] tracking-[0.16em] uppercase hover:bg-[#263C32] transition-colors"
            >
              <RotateCcw className="w-3 h-3 text-[#B49A68]" strokeWidth={1.5} />
              Reset Layout
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
};
