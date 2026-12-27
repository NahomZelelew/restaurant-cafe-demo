import { useSearchParams, Link } from 'react-router-dom';

export function ConfirmationPage() {
  const [searchParams] = useSearchParams();
  const orderCode = searchParams.get('orderCode');
  const txRef = searchParams.get('txRef');

  const orders = JSON.parse(localStorage.getItem('mock_orders') || '[]');
  const order = orders.find(o => o.orderCode === orderCode);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <p className="text-coffee/60">Order not found.</p>
      </div>
    );
  }

  const paymentStatus = txRef ? 'PAID' : order.paymentStatus;

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-2xl mx-auto px-8 py-16 space-y-12 text-center">
        <div className="w-20 h-20 bg-leaf/10 text-leaf rounded-full flex items-center justify-center mx-auto">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-serif text-coffee">Order placed</h1>
          <p className="text-coffee/70 text-lg">Thank you for your order.</p>
        </div>

        <div className="bg-cream border border-latte rounded-[24px] p-8 space-y-6 text-left">
          <div className="flex justify-between items-center border-b border-latte pb-4">
            <span className="text-coffee/60">Order code</span>
            <span className="font-bold text-cocoa text-xl">{order.orderCode}</span>
          </div>

          <div className="space-y-2">
            {order.items?.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{item.name} × {item.quantity}</span>
                <span>{(item.price * item.quantity).toLocaleString()} ETB</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center border-t border-latte pt-4">
            <span className="font-bold">Total</span>
            <span className="font-bold text-cocoa">{order.totalPrice?.toLocaleString()} ETB</span>
          </div>

          <div className="flex justify-between items-center text-sm text-coffee/60">
            <span>Order type</span>
            <span>{order.orderType}{order.tableNumber ? ` (Table ${order.tableNumber})` : ''}</span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span className="text-coffee/60">Payment</span>
            <span className={`font-bold ${paymentStatus === 'PAID' ? 'text-leaf' : 'text-cocoa'}`}>
              {paymentStatus === 'PAID' ? 'Paid' : 'Unpaid'}
            </span>
          </div>
        </div>

        <div className="text-sm text-coffee/40">
          No live tracking available — we'll contact you when ready.
        </div>

        <Link to="/menu" className="inline-block bg-latte text-coffee px-8 py-4 rounded-full font-bold hover:bg-latte/80 transition-colors">
          Back to menu
        </Link>
      </div>
    </div>
  );
}
