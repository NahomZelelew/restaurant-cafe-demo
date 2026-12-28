import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';
import { brand } from '../config/brand';
import { SmartImage } from '../components/SmartImage';
import { useCart } from '../lib/use-cart';

const CATEGORIES = ['Breakfast', 'Main Dishes', 'Modern', 'Hot Drinks', 'Cold Drinks'];

export function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);

  const activeCategory = searchParams.get('category') || CATEGORIES[0];
  const isFastingOnly = searchParams.get('fasting') === 'true';
  const tableNumber = searchParams.get('table');

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const res = await api.getMenu();
        if (res.success) {
          setMenuItems(res.data);
        } else {
          setError('Could not load menu. Please try again.');
        }
      } catch {
        setError('Network error. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = item.category === activeCategory;
    const matchesFasting = !isFastingOnly || item.isFasting;
    return matchesCategory && matchesFasting;
  });

  const setCategory = (category) => {
    const params = new URLSearchParams(searchParams);
    params.set('category', category);
    setSearchParams(params);
  };

  const toggleFasting = () => {
    const params = new URLSearchParams(searchParams);
    if (isFastingOnly) {
      params.delete('fasting');
    } else {
      params.set('fasting', 'true');
    }
    setSearchParams(params);
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} retry={() => window.location.reload()} />;

  return (
    <div className="min-h-screen pb-24">
      {/* QR Banner */}
      {tableNumber && brand.isStandard && (
        <div className="bg-cocoa text-cream px-8 py-3 text-center text-sm font-medium">
          Ordering for table {tableNumber}
        </div>
      )}

      {/* Sticky Tabs */}
      <div className="sticky top-0 lg:top-[73px] bg-cream/95 backdrop-blur-sm z-30 border-b border-latte shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat ? 'bg-cocoa text-cream' : 'bg-latte text-coffee hover:bg-latte/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={toggleFasting}
            className={`flex items-center gap-2 self-start md:self-auto px-6 py-2 rounded-full text-sm font-medium transition-colors border ${
              isFastingOnly ? 'bg-leaf text-cream border-leaf' : 'bg-cream text-leaf border-leaf/30 hover:border-leaf'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isFastingOnly ? 'bg-cream' : 'bg-leaf'}`}></span>
            Fasting (ጾም)
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <p className="text-coffee/40 text-lg">No dishes found in this category.</p>
            {isFastingOnly && (
              <button onClick={toggleFasting} className="text-cocoa font-bold underline">Show all dishes</button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedDish(item)}
                className={`group flex md:flex-col items-center md:items-start gap-4 p-4 md:p-0 rounded-2xl md:rounded-none bg-latte/10 md:bg-transparent cursor-pointer transition-all active:scale-[0.98] ${!item.isAvailable ? 'opacity-50 grayscale' : ''}`}
              >
                <div className="w-24 h-24 md:w-full md:h-64 rounded-xl md:rounded-[16px] overflow-hidden flex-shrink-0 relative">
                  <SmartImage src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {item.isFasting && (
                    <div className="absolute top-2 right-2 bg-leaf text-cream text-[8px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                      ጾም
                    </div>
                  )}
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-coffee/60 flex items-center justify-center text-cream font-bold text-sm">
                      Sold out
                    </div>
                  )}
                </div>
                <div className="flex-grow space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-lg leading-tight group-hover:text-cocoa transition-colors">{item.name}</h3>
                    {brand.isStandard && item.isAvailable && (
                      <button className="hidden md:flex bg-cocoa text-cream w-8 h-8 rounded-full items-center justify-center shadow-md">
                        <span className="text-xl font-bold">+</span>
                      </button>
                    )}
                  </div>
                  <p className="text-coffee/60 text-sm line-clamp-2 md:line-clamp-none">{item.description}</p>
                  <p className="text-cocoa font-bold mt-1">{item.price} ETB</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dish Panel */}
      {selectedDish && (
        <DishPanel dish={selectedDish} close={() => setSelectedDish(null)} />
      )}
    </div>
  );
}

function DishPanel({ dish, close }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(dish, quantity);
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-8 bg-coffee/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="absolute inset-0"
        onClick={close}
      />
      <div className="relative w-full max-w-lg bg-cream rounded-t-[24px] md:rounded-[24px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 md:slide-in-from-bottom-0 duration-300">
        <button
          onClick={close}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-cream/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-md text-coffee"
        >
          ✕
        </button>

        <div className="h-[250px] md:h-[300px]">
          <SmartImage src={dish.imageUrl} alt={dish.name} className="w-full h-full object-cover" />
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <h2 className="text-2xl font-bold">{dish.name}</h2>
              <span className="text-cocoa font-bold text-xl">{dish.price} ETB</span>
            </div>
            <p className="text-coffee/70">{dish.description}</p>
          </div>

          {brand.isStandard && dish.isAvailable && (
            <div className="space-y-6 pt-4 border-t border-latte">
              <div className="flex items-center justify-center md:justify-start gap-8">
                <span className="font-bold text-coffee/60 uppercase text-xs tracking-widest">Quantity</span>
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-latte flex items-center justify-center font-bold text-xl hover:bg-latte/50 active:scale-95 transition-all"
                  >
                    −
                  </button>
                  <span className="text-xl font-bold w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(100, quantity + 1))}
                    className="w-10 h-10 rounded-full border border-latte flex items-center justify-center font-bold text-xl hover:bg-latte/50 active:scale-95 transition-all"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-cocoa text-cream py-5 rounded-full font-bold text-lg hover:bg-cocoa/90 transition-all active:scale-[0.98] flex justify-between px-10"
              >
                <span>Add to order</span>
                <span>·</span>
                <span>{(dish.price * quantity).toLocaleString()} ETB</span>
              </button>
            </div>
          )}

          {!dish.isAvailable && (
            <div className="bg-latte p-4 rounded-xl text-center text-coffee/60 font-bold uppercase tracking-wider text-xs">
              Currently sold out
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-24 space-y-12">
      <div className="h-10 w-64 bg-latte/30 rounded-full animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <div key={i} className="space-y-4">
            <div className="h-64 bg-latte/20 rounded-[16px] animate-pulse" />
            <div className="h-4 w-3/4 bg-latte/30 rounded-full animate-pulse" />
            <div className="h-4 w-1/2 bg-latte/30 rounded-full animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ErrorState({ message, retry }) {
  return (
    <div className="py-48 text-center space-y-6">
      <p className="text-berbere font-medium">{message}</p>
      <button onClick={retry} className="bg-cocoa text-cream px-8 py-3 rounded-full font-bold">Retry</button>
    </div>
  );
}
