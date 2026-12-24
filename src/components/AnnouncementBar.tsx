import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { settings } = useStore();
  const messages = settings.announcementMessages;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  return (
    <div
      className="bg-electric-gradient text-[#FFFFFF] h-9 flex items-center justify-center px-4 overflow-hidden"
      role="region"
      aria-label="Store announcements"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] font-semibold tracking-[0.14em] uppercase text-center truncate"
        >
          ✦ {messages[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};
