import React from 'react';
import { motion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'up' | 'scale' | 'liquid' | 'left' | 'right';
  delay?: number;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}) => {
  const initial =
    variant === 'liquid'
      ? { opacity: 0, clipPath: 'inset(16% 0% 0% 0% round 28px)', scale: 1.03 }
      : variant === 'scale'
        ? { opacity: 0, scale: 0.94, y: 18 }
        : variant === 'left'
          ? { opacity: 0, x: -28 }
          : variant === 'right'
            ? { opacity: 0, x: 28 }
            : { opacity: 0, y: 24 };

  const whileInView =
    variant === 'liquid'
      ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1 }
      : variant === 'scale'
        ? { opacity: 1, scale: 1, y: 0 }
        : variant === 'left' || variant === 'right'
          ? { opacity: 1, x: 0 }
          : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: variant === 'liquid' ? 0.85 : 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
