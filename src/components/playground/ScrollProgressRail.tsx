import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background: 'linear-gradient(90deg, #4263FF 0%, #8B5CF6 35%, #FF4FA3 70%, #C5F85C 100%)',
      }}
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-[100] pointer-events-none no-print"
    />
  );
};
