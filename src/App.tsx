import React, { lazy, Suspense } from 'react';
import { useStore } from './context/StoreContext';
import { useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Home } from './pages/Home';
import { AuthModal } from './components/AuthModal';
import { PwaStatus } from './components/PwaControls';
import { PageShellSkeleton } from './components/Skeletons';

function lazyWithRetry<T extends React.ComponentType<any>>(factory: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (err: any) {
      const msg = String(err?.message || err || '');
      const isChunkError = /Failed to fetch dynamically imported module|ChunkLoadError|Importing a module script failed/i.test(msg);
      if (isChunkError && typeof window !== 'undefined') {
        try {
          const last = Number(window.sessionStorage?.getItem('jood_chunk_reload_at') || 0);
          if (!last || Date.now() - last > 20_000) {
            window.sessionStorage?.setItem('jood_chunk_reload_at', String(Date.now()));
            window.location.reload();
            return new Promise<{ default: T }>(() => {});
          }
        } catch {}
      }
      throw err;
    }
  });
}

const Catalog = lazyWithRetry(() => import('./pages/Catalog').then(m => ({ default: m.Catalog })));
const ProductDetails = lazyWithRetry(() => import('./pages/ProductDetails').then(m => ({ default: m.ProductDetails })));
const Checkout = lazyWithRetry(() => import('./pages/Checkout').then(m => ({ default: m.Checkout })));
const OrderSuccess = lazyWithRetry(() => import('./pages/OrderSuccess').then(m => ({ default: m.OrderSuccess })));
const OrderTracking = lazyWithRetry(() => import('./pages/OrderTracking').then(m => ({ default: m.OrderTracking })));
const AdminDashboard = lazyWithRetry(() => import('./pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const Profile = lazyWithRetry(() => import('./pages/Profile').then(m => ({ default: m.Profile })));
const ShoppingPages = lazyWithRetry(() => import('./pages/ShoppingPages').then(m => ({ default: m.ShoppingPages })));
const PolicyPage = lazyWithRetry(() => import('./pages/PolicyPage').then(m => ({ default: m.PolicyPage })));
const PointsPage = lazyWithRetry(() => import('./pages/PointsPage').then(m => ({ default: m.PointsPage })));

export const App: React.FC = () => {
  const { currentTab, isOfflineCatalog } = useStore();
  const { isRTL, language } = useLanguage();
  const ar = language === 'ar';

  return (
    <div className={`${currentTab !== 'admin' ? 'jood-storefront' : ''} min-h-screen flex flex-col bg-[#F7F5EE] text-[#162B24] dark:bg-[#0B1A15] dark:text-[#F7F5EE] font-cairo antialiased selection:bg-[#C29B48] selection:text-[#09261C] overflow-x-clip max-w-full w-full transition-colors ${isRTL ? 'rtl' : 'ltr'}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0E3B2B] focus:text-[#F7F5EE] focus:font-bold focus:shadow-lg"
      >
        {ar ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      {currentTab !== 'admin' && <Navbar />}
      <PwaStatus />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<PageShellSkeleton />}>
          {currentTab === 'home' && <Home />}
          {currentTab === 'catalog' && <Catalog />}
          {currentTab === 'wishlist' && <Catalog mode="wishlist" />}
          {currentTab === 'deals' && <Catalog mode="deals" />}
          {currentTab === 'recent' && <Catalog mode="recent" />}
          {(['brands', 'finder', 'help', 'contact', 'bundles'] as const).map(mode => currentTab === mode && <ShoppingPages key={mode} mode={mode} />)}
          {(['terms', 'privacy', 'refund', 'shipping'] as const).map(policy => currentTab === policy && <PolicyPage key={policy} activePolicy={policy} />)}
          {currentTab === 'product' && <ProductDetails />}
          {currentTab === 'cart' && <Catalog />}
          {currentTab === 'checkout' && <Checkout />}
          {currentTab === 'order-success' && <OrderSuccess />}
          {currentTab === 'track-order' && <OrderTracking />}
          {currentTab === 'profile' && <Profile />}
          {currentTab === 'points' && <PointsPage />}
          {currentTab === 'admin' && (
            isOfflineCatalog ? (
              <div className="max-w-xl mx-auto p-8 my-12 bg-white border border-[#E2DAC6] rounded-3xl text-center shadow-sm">
                <h1 className="text-xl font-black text-[#0E3B2B]">
                  {ar ? 'لوحة الإدارة تحتاج اتصالًا بالإنترنت' : 'Admin Dashboard Requires an Internet Connection'}
                </h1>
                <p className="mt-3 text-slate-600">
                  {ar ? 'اتصل بالإنترنت للتحقق من صلاحيات حسابك وعرض البيانات الحالية.' : 'Connect to verify your account permissions and load live data.'}
                </p>
                <a href="/catalog" className="inline-block mt-5 px-5 py-3 rounded-xl bg-[#0E3B2B] text-[#F7F5EE] font-bold">
                  {ar ? 'تصفح المواشي' : 'Browse Livestock'}
                </a>
              </div>
            ) : (
              <AdminDashboard />
            )
          )}
        </Suspense>
      </main>

      <CartDrawer />
      <QuickViewModal />
      <AuthModal />

      {currentTab !== 'admin' && <WhatsAppFloatingButton />}
      {currentTab !== 'admin' && <MobileBottomNav />}
      {currentTab !== 'admin' && <Footer />}
    </div>
  );
};
