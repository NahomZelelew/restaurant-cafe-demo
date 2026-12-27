import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { api } from '../lib/api';
import { brand } from '../config/brand';
import { SmartImage } from '../components/SmartImage';

export function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { items, totalPrice, clearCart } = useCart();
  const tableNumber = searchParams.get('table') || null;

  const [orderType, setOrderType] = useState(tableNumber ? 'Dine-in' : 'Pickup');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (tableNumber) {
      setOrderType('Dine-in');
    }
  }, [tableNumber]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    setLoading(true);
    setError(null);

    const orderData = {
      customerName,
      phone,
      orderType,
      items: items.map(i => ({ menuItemId: i.id, quantity: i.quantity })),
    };
    if (orderType === 'Delivery') orderData.address = address;
    if (orderType === 'Dine-in' && tableNumber) orderData.tableNumber = parseInt(tableNumber);

    try {
      const res = await api.createOrder(orderData);
      if (res.success) {
        clearCart();
        const orderId = res.data.orderCode;
        if (paymentMethod === 'CASH') {
          navigate(`/order/confirmation?orderCode=${orderId}`);
        } else {
          const provider = paymentMethod === 'TELEBIRR' ? 'TELEBIRR' : paymentMethod === 'CBE_BIRR' ? 'CBE_BIRR' : 'CHAPA';
          const payRes = await api.payDemo(orderId, provider);
          if (payRes.success) {
            navigate(`/order/confirmation?orderCode=${orderId}&txRef=${payRes.txRef}`);
          } else {
            setError(payRes.message || 'Payment failed. Try again.');
          }
        }
      } else {
        setError(res.message || 'Could not place order.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <p className="text-coffee/60">Your cart is empty. <Link to="/menu" className="text-cocoa font-bold underline">See the menu</Link></p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-4xl mx-auto px-8 py-16 space-y-12">
        <h1 className="text-4xl font-serif text-coffee">Checkout</h1>

        {error && (
          <div className="bg-berbere/10 text-berbere p-4 rounded-xl text-sm font-medium border border-berbere/20">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Order Type */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Order type</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Dine-in', 'Pickup', 'Delivery'].map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setOrderType(type)}
                  className={`p-6 rounded-[16px] border-2 text-left transition-all ${
                    orderType === type ? 'border-cocoa bg-cocoa/5' : 'border-latte bg-cream'
                  }`}
                >
                  <span className="font-bold text-lg">{type}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Your details</h2>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-coffee/40">Name</label>
              <input
                required
                type="text"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-coffee/40">Phone</label>
              <input
                required
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
              />
            </div>

            {orderType === 'Delivery' && (
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-coffee/40">Delivery address</label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full bg-latte/20 border-b-2 border-latte p-4 text-lg focus:outline-none focus:border-cocoa transition-colors"
                />
              </div>
            )}

            {orderType === 'Dine-in' && tableNumber && (
              <div className="bg-latte/20 p-4 rounded-xl text-coffee/70">
                Table {tableNumber}
              </div>
            )}
          </div>

          {/* Payment */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Payment</h2>
            <div className="space-y-3">
              {[
                { value: 'CASH', label: 'Cash on delivery / pickup' },
                { value: 'TELEBIRR', label: 'Telebirr (Demo: no money moves)' },
                { value: 'CBE_BIRR', label: 'CBE Birr (Demo: no money moves)' },
                { value: 'CHAPA', label: 'Chapa (Demo: no money moves)' },
              ].map(opt => (
                <label key={opt.value} className={`flex items-center gap-4 p-4 rounded-[12px] border-2 cursor-pointer transition-all ${paymentMethod === opt.value ? 'border-cocoa bg-cocoa/5' : 'border-latte'}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={paymentMethod === opt.value}
                    onChange={e => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 accent-cocoa"
                  />
                  <span className="font-medium">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-latte/20 rounded-[24px] p-8 space-y-4">
            <h2 className="text-xl font-bold">Summary</h2>
            <div className="flex justify-between">
              <span className="text-coffee/60">Total</span>
              <span className="font-bold text-cocoa">{totalPrice.toLocaleString()} ETB</span>
            </div>
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-cocoa text-cream py-5 rounded-full font-bold text-lg hover:bg-cocoa/90 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-4"
            >
              {loading ? (
                <span className="w-6 h-6 border-4 border-cream/30 border-t-cream rounded-full animate-spin"></span>
              ) : 'Place order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
