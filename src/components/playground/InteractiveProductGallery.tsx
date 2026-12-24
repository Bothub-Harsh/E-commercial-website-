import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize2, X } from 'lucide-react';

interface InteractiveProductGalleryProps {
  images: string[];
  productName: string;
  badge?: string;
}

export const InteractiveProductGallery: React.FC<InteractiveProductGalleryProps> = ({
  images,
  productName,
  badge,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomScale, setZoomScale] = useState<1 | 1.8 | 2.4>(1);
  const [panEpoch, setPanEpoch] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const cycleZoom = () => {
    setZoomScale((prev) => {
      const next = prev === 1 ? 1.8 : prev === 1.8 ? 2.4 : 1;
      if (next === 1) setPanEpoch((e) => e + 1);
      return next;
    });
  };

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-4">
      {/* Thumbnail Column */}
      <div className="flex sm:flex-col gap-3 sm:w-20 shrink-0 overflow-x-auto sm:overflow-visible">
        {images.map((img, i) => (
          <button
            key={img}
            type="button"
            onClick={() => {
              setActiveIndex(i);
              setZoomScale(1);
              setPanEpoch((e) => e + 1);
            }}
            aria-label={`View photo ${i + 1}`}
            className={`relative aspect-[3/4] w-16 sm:w-full shrink-0 overflow-hidden rounded-[14px] border-2 transition-all ${
              activeIndex === i
                ? 'border-[#4263FF] ring-2 ring-[#4263FF]/20'
                : 'border-[#E4E0F0] opacity-70 hover:opacity-100'
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main Zoom & Drag-to-Pan Stage */}
      <div className="flex-1">
        <div
          data-cursor={zoomScale > 1 ? 'drag' : 'zoom'}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-[26px] bg-[#F5F2FF] border border-[#E4E0F0] shadow-[0_24px_60px_-28px_rgba(23,22,41,0.28)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeIndex}-${panEpoch}`}
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 22px)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              drag={zoomScale > 1}
              dragConstraints={{ left: -260, right: 260, top: -320, bottom: 320 }}
              dragElastic={0.08}
              onDoubleClick={cycleZoom}
              className={`w-full h-full ${
                zoomScale > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : 'cursor-zoom-in'
              }`}
            >
              <motion.img
                src={images[activeIndex] ?? images[0]}
                alt={productName}
                draggable={false}
                animate={{ scale: zoomScale }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover select-none"
              />
            </motion.div>
          </AnimatePresence>

          {badge && (
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#C5F85C] text-[#171629] text-[10px] font-bold tracking-[0.14em] uppercase pointer-events-none shadow-sm">
              {badge}
            </span>
          )}

          <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={cycleZoom}
              aria-label="Toggle zoom"
              className="h-10 px-3.5 rounded-full glass-dark text-[#FFFFFF] hover:bg-[#4263FF] text-[11px] font-semibold flex items-center gap-1.5 transition-colors"
            >
              {zoomScale >= 2.4 ? (
                <ZoomOut className="w-3.5 h-3.5" />
              ) : (
                <ZoomIn className="w-3.5 h-3.5" />
              )}
              <span className="tabular-nums">{zoomScale.toFixed(1)}×</span>
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open fullscreen view"
              className="w-10 h-10 rounded-full glass-dark text-[#FFFFFF] hover:bg-[#FF4FA3] flex items-center justify-center transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-[11px] text-[#5C5975] mt-3">
          {zoomScale > 1
            ? 'Drag anywhere to inspect texture details · Click zoom to reset'
            : 'Double-click or press zoom to inspect craft closely · Drag when zoomed'}
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-[95] bg-[#171629]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 no-print"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen image"
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#FFFFFF]/10 border border-[#E9E2FF]/30 text-[#FFFFFF] hover:bg-[#C5F85C] hover:text-[#171629] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={images[activeIndex] ?? images[0]}
              alt={productName}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-[20px]"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
