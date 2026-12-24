import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'default' | 'pointer' | 'view' | 'drag' | 'explore' | 'compare';

const MODE_LABELS: Record<CursorMode, string> = {
  default: '',
  pointer: '',
  view: 'View',
  drag: 'Drag',
  explore: 'Explore',
  compare: 'Slide',
};

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const springX = useSpring(rawX, { stiffness: 500, damping: 42, mass: 0.35 });
  const springY = useSpring(rawY, { stiffness: 500, damping: 42, mass: 0.35 });
  const dotX = useSpring(rawX, { stiffness: 900, damping: 55, mass: 0.15 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 55, mass: 0.15 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () => setEnabled(finePointer.matches && !reduced.matches);
    check();
    finePointer.addEventListener('change', check);
    reduced.addEventListener('change', check);
    return () => {
      finePointer.removeEventListener('change', check);
      reduced.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      // Yield cleanly inside form inputs
      if (target.closest('input, textarea, select')) {
        setVisible(false);
        return;
      }

      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        const next = cursorEl.dataset.cursor as CursorMode;
        if (next in MODE_LABELS) {
          setMode(next);
          return;
        }
      }

      if (target.closest('a, button, [role="button"], [role="tab"]')) {
        setMode('pointer');
        return;
      }

      setMode('default');
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isLabeled = mode !== 'default' && mode !== 'pointer';
  const size = isLabeled ? 66 : mode === 'pointer' ? 42 : 28;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[120] hidden lg:block no-print"
      aria-hidden="true"
    >
      {/* Outer ring / pill */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : 1,
          backgroundColor: isLabeled
            ? 'rgba(38, 60, 50, 0.92)'
            : mode === 'pointer'
              ? 'rgba(180, 154, 104, 0.14)'
              : 'rgba(248, 245, 239, 0.08)',
          borderColor: isLabeled
            ? '#B49A68'
            : mode === 'pointer'
              ? 'rgba(180, 154, 104, 0.8)'
              : 'rgba(180, 154, 104, 0.55)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {isLabeled && (
          <span className="text-[9px] tracking-[0.2em] uppercase text-[#F8F5EF] font-medium select-none">
            {MODE_LABELS[mode]}
          </span>
        )}
      </motion.div>

      {/* Center gold dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isLabeled ? 1 : 0,
          scale: mode === 'pointer' ? 0.6 : pressed ? 1.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#B49A68]"
      />
    </div>
  );
};
