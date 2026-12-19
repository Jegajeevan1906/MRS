import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { StoreProvider } from './context/StoreContext';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CheckoutProvider } from './context/CheckoutContext';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import BrandsPage from './pages/BrandsPage';
import OffersPage from './pages/OffersPage';
import AboutPage from './pages/AboutPage';
import StoresPage from './pages/StoresPage';
import ContactPage from './pages/ContactPage';
import Checkout from './pages/Checkout';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';
import PaymentPending from './pages/PaymentPending';
import NotFoundPage from './pages/NotFoundPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminAdsPage from './pages/admin/AdminAdsPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

function AdminLoginRoute() {
  const { isAuthenticated } = useAdminAuth();
  if (isAuthenticated) {
    return <Navigate to="/mrs.admin" replace />;
  }
  return <AdminLoginPage />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <StoreProvider>
          <AdminAuthProvider>
            <CartProvider>
              <WishlistProvider>
                <CheckoutProvider>
                  <Routes>
                    {/* Public Customer Website */}
                    <Route element={<MainLayout />}>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/products" element={<ProductListPage />} />
                      <Route path="/category/:slug" element={<ProductListPage />} />
                      <Route path="/product/:slug" element={<ProductDetailPage />} />
                      <Route path="/wishlist" element={<WishlistPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/payment/success" element={<PaymentSuccess />} />
                      <Route path="/payment/failed" element={<PaymentFailed />} />
                      <Route path="/payment/pending" element={<PaymentPending />} />
                      <Route path="/brands" element={<BrandsPage />} />
                      <Route path="/offers" element={<OffersPage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/stores" element={<StoresPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Route>

                    {/* Hidden Admin Portal (/mrs.admin) */}
                    <Route path="/mrs.admin/login" element={<AdminLoginRoute />} />
                    <Route path="/mrs.admin" element={<AdminLayout />}>
                      <Route index element={<AdminOverviewPage />} />
                      <Route path="products" element={<AdminProductsPage />} />
                      <Route path="categories" element={<AdminCategoriesPage />} />
                      <Route path="ads" element={<AdminAdsPage />} />
                      <Route path="settings" element={<AdminSettingsPage />} />
                      <Route path="*" element={<Navigate to="/mrs.admin" replace />} />
                    </Route>
                  </Routes>
                </CheckoutProvider>
              </WishlistProvider>
            </CartProvider>
          </AdminAuthProvider>
        </StoreProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
