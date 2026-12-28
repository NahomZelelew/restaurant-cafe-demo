import { Link } from 'react-router-dom';
import { useCart } from '../lib/use-cart';
import { SmartImage } from '../components/SmartImage';

export function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 space-y-8">
        <div className="w-24 h-24 bg-latte rounded-full flex items-center justify-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-coffee/40">
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-serif text-coffee">Your cart is empty</h1>
          <p className="text-coffee/60">Add some delicious dishes to get started.</p>
        </div>
        <Link to="/menu" className="bg-cocoa text-cream px-8 py-4 rounded-full font-bold hover:bg-cocoa/90 transition-colors">
          See the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-8 py-16 space-y-12">
        <h1 className="text-4xl font-serif text-coffee">Your order</h1>

        <div className="space-y-6">
          {items.map(item => (
            <div key={item.id} className="flex gap-6 bg-cream border border-latte rounded-[16px] p-4 items-center">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <SmartImage src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow space-y-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-cocoa font-bold">{item.price} ETB</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-latte/20 rounded-full p-1">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full hover:bg-latte transition-colors font-bold">−</button>
                  <span className="w-6 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full hover:bg-latte transition-colors font-bold">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-coffee/30 hover:text-berbere transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-latte/20 rounded-[24px] p-8 space-y-6">
          <div className="flex justify-between items-center text-xl font-bold">
            <span>Total</span>
            <span className="text-cocoa">{totalPrice.toLocaleString()} ETB</span>
          </div>
          <Link to="/checkout" className="block w-full bg-cocoa text-cream py-5 rounded-full font-bold text-center text-lg hover:bg-cocoa/90 transition-colors">
            Go to checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
