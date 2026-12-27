import { Outlet } from 'react-router-dom';
import { Navigation, MobileTopBar, BottomNav } from '../components/Navigation';
import { Footer } from '../components/Footer';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-coffee selection:bg-cocoa selection:text-cream">
      <Navigation />
      <MobileTopBar />

      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
