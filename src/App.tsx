import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { StoreLayout } from './components/StoreLayout';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { WishlistPage } from './pages/WishlistPage';
import { StoryPage } from './pages/StoryPage';

const AdminDashboard = lazy(() =>
  import('./pages/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
);

const ScrollManager: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <ScrollManager />
          <Routes>
            <Route
              path="/admin"
              element={
                <Suspense
                  fallback={
                    <div className="min-h-screen bg-[#171629] text-[#E9E2FF] flex items-center justify-center text-sm tracking-[0.14em] uppercase">
                      Loading Admin Studio...
                    </div>
                  }
                >
                  <AdminDashboard />
                </Suspense>
              }
            />
            <Route
              path="/"
              element={
                <StoreLayout>
                  <HomePage />
                </StoreLayout>
              }
            />
            <Route
              path="/shop"
              element={
                <StoreLayout>
                  <ShopPage />
                </StoreLayout>
              }
            />
            <Route
              path="/collections/:slug"
              element={
                <StoreLayout>
                  <CollectionPage />
                </StoreLayout>
              }
            />
            <Route
              path="/product/:slug"
              element={
                <StoreLayout>
                  <ProductDetailPage />
                </StoreLayout>
              }
            />
            <Route
              path="/cart"
              element={
                <StoreLayout>
                  <CartPage />
                </StoreLayout>
              }
            />
            <Route
              path="/checkout"
              element={
                <StoreLayout>
                  <CheckoutPage />
                </StoreLayout>
              }
            />
            <Route
              path="/order-confirmation/:orderId"
              element={
                <StoreLayout>
                  <OrderConfirmationPage />
                </StoreLayout>
              }
            />
            <Route
              path="/wishlist"
              element={
                <StoreLayout>
                  <WishlistPage />
                </StoreLayout>
              }
            />
            <Route
              path="/story"
              element={
                <StoreLayout>
                  <StoryPage />
                </StoreLayout>
              }
            />
            <Route
              path="*"
              element={
                <StoreLayout>
                  <HomePage />
                </StoreLayout>
              }
            />
          </Routes>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}
