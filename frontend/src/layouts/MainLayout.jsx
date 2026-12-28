import { Outlet } from 'react-router-dom';
import { Navigation, MobileTopBar, BottomNav } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { CartProvider } from '../lib/cart-provider';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-coffee selection:bg-cocoa selection:text-cream">
      <Navigation />
      <MobileTopBar />

      <main className="flex-grow">
        <CartProvider>
          <Outlet />
        </CartProvider>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
