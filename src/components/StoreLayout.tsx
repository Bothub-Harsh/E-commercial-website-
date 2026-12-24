import React from 'react';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { QuickViewModal } from './QuickViewModal';
import { ToastContainer } from './ToastContainer';
import { CustomCursor } from './showroom/CustomCursor';
import { ScrollProgressRail } from './showroom/ScrollProgressRail';

export const StoreLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#252522]">
      <ScrollProgressRail />
      <CustomCursor />
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
};
