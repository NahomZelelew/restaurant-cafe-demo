import { NavLink } from 'react-router-dom';
import { brand } from '../config/brand';

export function Navigation() {
  return (
    <nav className="hidden lg:flex items-center justify-between px-8 py-6 bg-cream border-b border-latte">
      <div className="flex-1">
        <NavLink to="/" className="text-2xl font-serif text-coffee">
          {brand.name} <span className="text-sm font-ethiopid opacity-60">{brand.amharicName}</span>
        </NavLink>
      </div>

      <div className="flex items-center gap-8 font-medium">
        <NavLink to="/" className={({ isActive }) => isActive ? 'text-cocoa' : 'hover:text-cocoa'}>Home</NavLink>
        <NavLink to="/menu" className={({ isActive }) => isActive ? 'text-cocoa' : 'hover:text-cocoa'}>Menu</NavLink>
        <a href="#visit" className="hover:text-cocoa">Visit</a>
      </div>

      <div className="flex-1 flex justify-end gap-4">
        {brand.isStandard && (
          <button className="bg-latte text-coffee px-6 py-2 rounded-full hover:bg-latte/80 transition-colors">
            Order online
          </button>
        )}
        <NavLink
          to="/reserve"
          className="bg-cocoa text-cream px-6 py-2 rounded-full hover:bg-cocoa/90 transition-colors"
        >
          Book a table
        </NavLink>
      </div>
    </nav>
  );
}

export function MobileTopBar() {
  return (
    <header className="lg:hidden flex items-center justify-center p-4 bg-cream border-b border-latte sticky top-0 z-50">
      <NavLink to="/" className="text-xl font-serif text-coffee">
        {brand.name}
      </NavLink>
    </header>
  );
}

export function BottomNav() {
  const iconClass = "flex flex-col items-center gap-1 text-xs";
  const activeClass = "text-cocoa font-bold";
  const inactiveClass = "text-coffee/60";

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-cream border-t border-latte px-4 pt-2 pb-safe z-50">
      <div className="flex items-center justify-around h-16 relative">
        <NavLink to="/" className={({ isActive }) => `${iconClass} ${isActive ? activeClass : inactiveClass}`}>
          <HomeIcon />
          <span>Home</span>
        </NavLink>

        <NavLink to="/menu" className={({ isActive }) => `${iconClass} ${isActive ? activeClass : inactiveClass}`}>
          <MenuIcon />
          <span>Menu</span>
        </NavLink>

        {/* Center button */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2">
          {brand.isStandard ? (
            <NavLink
              to="/order"
              className="bg-cocoa text-cream w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-lg border-4 border-cream"
            >
              <CartIcon />
              <span className="text-[10px] font-bold mt-0.5">Order</span>
            </NavLink>
          ) : (
            <NavLink
              to="/reserve"
              className="bg-cocoa text-cream w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-lg border-4 border-cream"
            >
              <CalendarIcon />
              <span className="text-[10px] font-bold mt-0.5">Book</span>
            </NavLink>
          )}
        </div>

        <div className="w-12" /> {/* Spacer for center button */}

        {brand.isStandard ? (
          <NavLink to="/reserve" className={({ isActive }) => `${iconClass} ${isActive ? activeClass : inactiveClass}`}>
            <CalendarIcon />
            <span>Book</span>
          </NavLink>
        ) : (
          <div className="w-10" />
        )}

        <a href="#visit" className={`${iconClass} ${inactiveClass}`}>
          <MapIcon />
          <span>Visit</span>
        </a>
      </div>
    </nav>
  );
}

// Simple Inline SVG Icons
const HomeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

const CartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const MapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
