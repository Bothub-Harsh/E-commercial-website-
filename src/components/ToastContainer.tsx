import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3 max-w-sm w-[calc(100vw-3rem)] pointer-events-none no-print"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto rounded-[18px] bg-[#171629] text-[#FFFFFF] border border-[#8B5CF6]/50 px-4 py-3.5 flex items-start gap-3 shadow-[0_20px_50px_-14px_rgba(66,99,255,0.45)]"
            role="status"
          >
            <div className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-[#C5F85C] text-[#171629] flex items-center justify-center">
              {toast.tone === 'warning' ? (
                <AlertCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
              ) : (
                <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-bold tracking-[0.06em] uppercase text-[#FFFFFF]">
                {toast.title}
              </p>
              {toast.description && (
                <p className="text-[12px] text-[#E9E2FF]/80 mt-0.5 leading-snug truncate">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#E9E2FF]/60 hover:text-[#FFFFFF] transition-colors p-0.5"
            >
              <X className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
