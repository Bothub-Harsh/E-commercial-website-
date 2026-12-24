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
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto bg-[#252522] text-[#F8F5EF] border border-[#B49A68]/40 px-4 py-3.5 flex items-start gap-3"
            role="status"
          >
            <div className="mt-0.5 shrink-0">
              {toast.tone === 'success' ? (
                <Check className="w-4 h-4 text-[#B49A68]" strokeWidth={1.6} />
              ) : toast.tone === 'warning' ? (
                <AlertCircle className="w-4 h-4 text-[#B49A68]" strokeWidth={1.6} />
              ) : (
                <span className="block w-1.5 h-1.5 mt-1.5 bg-[#B49A68]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] tracking-[0.08em] uppercase font-medium text-[#F8F5EF]">
                {toast.title}
              </p>
              {toast.description && (
                <p className="text-[12px] text-[#D7D0C2] mt-0.5 leading-snug truncate">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#A39B8F] hover:text-[#F8F5EF] transition-colors p-0.5"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
