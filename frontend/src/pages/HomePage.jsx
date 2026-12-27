import { NavLink } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { brand } from '../config/brand';
import { TibebBorder } from '../components/TibebBorder';

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section className="bg-cream pt-12 pb-20 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl md:text-7xl leading-tight text-coffee font-serif">
              From first cup <br className="hidden md:block" /> to last bite
            </h1>
            <p className="text-coffee/80 text-lg md:text-xl max-w-xl mx-auto lg:mx-0">
              Jebena coffee in the morning, injera and tibs all day, in the heart of Bole.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <NavLink
                to="/menu"
                className="bg-cocoa text-cream px-8 py-4 rounded-full font-medium hover:bg-cocoa/90 transition-colors text-lg"
              >
                See the menu
              </NavLink>
              <NavLink
                to="/reserve"
                className="bg-latte text-coffee px-8 py-4 rounded-full font-medium hover:bg-latte/80 transition-colors text-lg"
              >
                Book a table
              </NavLink>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 h-[300px] md:h-[500px]">
            {/* Phone: one rounded dark photo card */}
            <div className="block lg:hidden h-full w-full">
              <SmartImage
                alt="Ethiopian coffee ceremony"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>

            {/* Desktop: Grid of photos around edges */}
            <div className="hidden lg:grid grid-cols-12 grid-rows-12 h-full w-full gap-4">
              <div className="col-span-7 row-span-12">
                <SmartImage alt="Main dish" className="w-full h-full object-cover rounded-3xl" />
              </div>
              <div className="col-span-5 row-span-6">
                <SmartImage alt="Coffee" className="w-full h-full object-cover rounded-3xl" />
              </div>
              <div className="col-span-5 row-span-6">
                <SmartImage alt="Interior" className="w-full h-full object-cover rounded-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Row */}
      <section className="bg-cream py-12 px-8 border-y border-latte/50 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex justify-between gap-8 min-w-max md:min-w-0">
          <CategoryIcon name="Breakfast" path="/menu" />
          <CategoryIcon name="Main Dishes" path="/menu" />
          <CategoryIcon name="Modern" path="/menu" />
          <CategoryIcon name="Hot Drinks" path="/menu" />
          <CategoryIcon name="Cold Drinks" path="/menu" />
        </div>
      </section>

      {/* 3. House Favorites */}
      <section className="bg-cream py-24 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-coffee mb-12">House favorites</h2>
          <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible pb-8 lg:pb-0 no-scrollbar snap-x snap-mandatory">
            <FavoriteCard name="Doro Wat" price="550" fasting={false} />
            <FavoriteCard name="Beyaynetu" price="340" fasting={true} />
            <FavoriteCard name="Rosemary Beef Tibs" price="480" fasting={false} />
            <FavoriteCard name="Jebena Buna" price="60" fasting={true} />
          </div>
        </div>
      </section>

      {/* 4. Coffee Ceremony */}
      <section className="bg-coffee text-cream py-24 px-8 relative overflow-hidden">
        <TibebBorder className="absolute top-0 left-0" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[400px] lg:h-[600px] rounded-[40px] overflow-hidden order-2 lg:order-1">
             <SmartImage alt="Traditional coffee ceremony" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-coffee/80 to-transparent"></div>
          </div>
          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-serif text-gold leading-tight">
                The traditional coffee ceremony
              </h2>
              <p className="opacity-80 text-lg">
                More than just a drink, it's a moment of connection. Experience the three rounds of brewing.
              </p>
            </div>

            <div className="space-y-8">
              <CeremonyStep
                title="Abol (አቦል)"
                desc="The first round, rich and powerful, served to start the conversation."
              />
              <CeremonyStep
                title="Tona (ቶና)"
                desc="The second round, balanced and social, where the flavors open up."
              />
              <CeremonyStep
                title="Bereka (በረካ)"
                desc="The third and final round, a blessing for the journey ahead."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Story Section */}
      <section className="bg-cream py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif text-coffee">Our story</h2>
            <div className="space-y-4 opacity-80 text-lg">
              <p>
                Founded in the heart of Bole, Gebeta House was born from a desire to share the warmth of Ethiopian hospitality with the modern world.
              </p>
              <p>
                Every dish we serve is a bridge between tradition and the contemporary spirit of Addis Ababa, prepared with ingredients sourced from local farmers.
              </p>
            </div>
          </div>
          <div className="h-[300px] md:h-[400px] rounded-3xl overflow-hidden">
             <SmartImage alt="The restaurant kitchen" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* 6. Fasting Banner */}
      <section className="px-8 pb-24">
        <NavLink to="/menu" className="block max-w-7xl mx-auto bg-leaf text-cream p-8 md:p-12 rounded-[24px] group">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left space-y-2">
              <h2 className="text-2xl md:text-3xl font-serif">Fasting today?</h2>
              <p className="opacity-90 text-lg">Our beyaynetu and more delicious vegan options.</p>
            </div>
            <div className="bg-cream text-leaf px-8 py-4 rounded-full font-bold group-hover:bg-latte transition-colors">
              See fasting menu
            </div>
          </div>
        </NavLink>
      </section>

      {/* 7. Gallery Section */}
      <section className="bg-cream py-24 px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="text-3xl md:text-4xl font-serif text-coffee text-center">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[500px] md:h-[600px]">
             <div className="col-span-2 row-span-1 md:row-span-2 rounded-3xl overflow-hidden"><SmartImage alt="Gallery 1" className="w-full h-full object-cover" /></div>
             <div className="col-span-1 rounded-3xl overflow-hidden"><SmartImage alt="Gallery 2" className="w-full h-full object-cover" /></div>
             <div className="col-span-1 rounded-3xl overflow-hidden"><SmartImage alt="Gallery 3" className="w-full h-full object-cover" /></div>
             <div className="col-span-1 rounded-3xl overflow-hidden"><SmartImage alt="Gallery 4" className="w-full h-full object-cover" /></div>
             <div className="col-span-1 rounded-3xl overflow-hidden"><SmartImage alt="Gallery 5" className="w-full h-full object-cover" /></div>
          </div>
        </div>
      </section>

      {/* 8. Reviews Section */}
      <section className="bg-latte py-24 px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="text-3xl md:text-4xl font-serif text-coffee text-center">What people say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ReviewCard text="The rosemary beef tibs are a revelation. Best I've had in Bole." author="Abebe K." />
            <ReviewCard text="Beautiful atmosphere and the coffee ceremony is so authentic." author="Sara T." />
            <ReviewCard text="Great place for a modern twist on traditional breakfast." author="Dina M." />
          </div>
        </div>
      </section>

      {/* 9. Visit Section */}
      <section id="visit" className="bg-cream py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <h2 className="text-3xl md:text-4xl font-serif text-coffee">Visit us</h2>
            <div className="space-y-8">
              <VisitInfo title="Location" value={brand.address} />
              <VisitInfo title="Phone" value={brand.phone} />
              <div className="space-y-4">
                 <h3 className="text-xs uppercase tracking-widest font-bold text-coffee/40">Opening Hours</h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div><p className="font-bold">Mon - Fri</p><p className="opacity-70">{brand.hours.weekdays}</p></div>
                    <div><p className="font-bold">Sat - Sun</p><p className="opacity-70">{brand.hours.weekends}</p></div>
                 </div>
              </div>
            </div>
          </div>
          <div className="bg-latte rounded-3xl h-[400px] flex items-center justify-center text-coffee/40">
            Map Placeholder
          </div>
        </div>
      </section>
    </div>
  );
}

function CategoryIcon({ name, path }) {
  return (
    <NavLink to={path} className="flex flex-col items-center gap-3 group">
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-latte flex items-center justify-center group-hover:bg-cocoa/10 transition-colors border border-coffee/5">
         <div className="w-10 h-10 text-cocoa">
            {/* Simple SVG icon placeholder logic */}
            <PlaceholderIcon name={name} />
         </div>
      </div>
      <span className="text-sm font-medium text-coffee/80">{name}</span>
    </NavLink>
  );
}

function FavoriteCard({ name, price, fasting }) {
  return (
    <div className="min-w-[280px] bg-cream border border-latte rounded-[16px] overflow-hidden snap-center group">
       <div className="h-64 overflow-hidden relative">
          <SmartImage alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          {fasting && (
            <div className="absolute top-4 right-4 bg-leaf text-cream text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
               <span className="w-2 h-2 bg-cream rounded-full"></span> ጾም (Fasting)
            </div>
          )}
       </div>
       <div className="p-6 space-y-2">
          <h3 className="text-lg font-bold">{name}</h3>
          <p className="text-cocoa font-medium">{price} ETB</p>
       </div>
    </div>
  );
}

function CeremonyStep({ title, desc }) {
  return (
    <div className="space-y-1">
      <h3 className="text-xl font-serif text-gold">{title}</h3>
      <p className="opacity-70">{desc}</p>
    </div>
  );
}

function ReviewCard({ text, author }) {
  return (
    <div className="bg-cream/50 p-8 rounded-[16px] border border-coffee/5 space-y-4 italic">
      <p>"{text}"</p>
      <div className="not-italic flex items-center gap-2">
        <div className="w-6 h-px bg-coffee/20"></div>
        <span className="text-xs font-bold uppercase tracking-widest text-coffee/60">{author}</span>
        <span className="text-[10px] text-coffee/30 ml-auto">Sample review</span>
      </div>
    </div>
  );
}

function VisitInfo({ title, value }) {
  return (
    <div className="space-y-1">
      <h3 className="text-xs uppercase tracking-widest font-bold text-coffee/40">{title}</h3>
      <p className="text-lg font-medium">{value}</p>
    </div>
  );
}

function PlaceholderIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
      {/* Breakfast: Fried egg */}
      {name === 'Breakfast' && (
        <>
          <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="3" fill="currentColor" opacity="0.3" />
        </>
      )}

      {/* Main Dishes: Plate of food */}
      {name === 'Main Dishes' && (
        <>
          <ellipse cx="12" cy="12" rx="9" ry="6" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="5" ry="3" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        </>
      )}

      {/* Modern: Burger */}
      {name === 'Modern' && (
        <>
          <path d="M5 11a7 7 0 0 1 14 0H5z" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 14h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}

      {/* Hot Drinks: Coffee cup with steam */}
      {name === 'Hot Drinks' && (
        <>
          <path d="M17 10h1a3 3 0 0 1 0 6h-1" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 10h13v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-5z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 4c1-1 1-2 0-3M11 4c1-1 1-2 0-3M15 4c1-1 1-2 0-3" stroke="currentColor" strokeWidth="1" />
        </>
      )}

      {/* Cold Drinks: Glass with a straw */}
      {name === 'Cold Drinks' && (
        <>
          <path d="M7 8l1 12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2l1-12H7z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 8h12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13 2l-3 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
