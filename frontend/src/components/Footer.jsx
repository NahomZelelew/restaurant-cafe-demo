import { brand } from '../config/brand';
import { TibebBorder } from './TibebBorder';

export function Footer() {
  return (
    <footer className="bg-coffee text-cream relative">
      <TibebBorder className="absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto px-8 pt-16 pb-24 lg:pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-serif text-gold">
            {brand.name} <span className="text-sm font-ethiopid">{brand.amharicName}</span>
          </h2>
          <p className="opacity-80 text-sm max-w-xs">
            Authentic Ethiopian coffee and food in the heart of Bole. From our family to yours.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-gold uppercase tracking-wider text-xs">Hours</h3>
          <ul className="space-y-2 opacity-80 text-sm">
            <li>Mon - Fri: {brand.hours.weekdays}</li>
            <li>Sat - Sun: {brand.hours.weekends}</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-gold uppercase tracking-wider text-xs">Visit</h3>
          <p className="opacity-80 text-sm">{brand.address}</p>
          <p className="opacity-80 text-sm">{brand.phone}</p>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-gold uppercase tracking-wider text-xs">Links</h3>
          <ul className="space-y-2 opacity-80 text-sm">
            <li><a href="/menu" className="hover:text-gold">Menu</a></li>
            <li><a href="/reserve" className="hover:text-gold">Book a table</a></li>
            {brand.isStandard && <li><a href="/order" className="hover:text-gold">Order online</a></li>}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-8 text-center text-xs opacity-40">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
