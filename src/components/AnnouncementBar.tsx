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
    }, 5200);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  return (
    <div
      className="bg-[#252522] text-[#F1EBDD] h-9 flex items-center justify-center px-4 overflow-hidden border-b border-[#3B3A35]/60"
      role="region"
      aria-label="Store announcements"
    >
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] tracking-[0.14em] uppercase text-center truncate font-light"
        >
          {messages[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};
