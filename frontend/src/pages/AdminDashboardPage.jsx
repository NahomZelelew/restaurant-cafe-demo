import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ORDER_STATUSES = ['PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'];
const RESERVATION_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'];

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('mock_orders') || '[]'));
  const [reservations, setReservations] = useState(() => JSON.parse(localStorage.getItem('mock_reservations') || '[]'));
  const [menuItems, setMenuItems] = useState(() => JSON.parse(localStorage.getItem('mock_menu') || '[]'));

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
  }, [navigate]);

  const updateOrderStatus = (orderId, newStatus) => {
    const ordersData = JSON.parse(localStorage.getItem('mock_orders') || '[]');
    const updated = ordersData.map(o =>
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    localStorage.setItem('mock_orders', JSON.stringify(updated));
    setOrders(updated);
  };

  const updateReservationStatus = (resId, newStatus) => {
    const reservationsData = JSON.parse(localStorage.getItem('mock_reservations') || '[]');
    const updated = reservationsData.map(r =>
      r.id === resId ? { ...r, status: newStatus } : r
    );
    localStorage.setItem('mock_reservations', JSON.stringify(updated));
    setReservations(updated);
  };

  const toggleSoldOut = (itemId) => {
    const menuData = JSON.parse(localStorage.getItem('mock_menu') || '[]');
    const updated = menuData.map(m =>
      m.id === itemId ? { ...m, isAvailable: !m.isAvailable } : m
    );
    localStorage.setItem('mock_menu', JSON.stringify(updated));
    setMenuItems(updated);
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-coffee text-cream px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-serif">Admin Dashboard</h1>
        <button onClick={logout} className="text-sm opacity-80 hover:opacity-100">Logout</button>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {['orders', 'reservations', 'menu'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                activeTab === tab ? 'bg-cocoa text-cream' : 'bg-latte text-coffee'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-coffee">Orders</h2>
            {orders.length === 0 ? (
              <p className="text-coffee/40">No orders yet.</p>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-cream border border-latte rounded-[16px] p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-bold text-cocoa">{order.orderCode}</p>
                        <p className="text-sm text-coffee/60">{order.customerName} • {order.phone}</p>
                        <p className="text-sm text-coffee/60">{order.orderType}{order.tableNumber ? ` (Table ${order.tableNumber})` : ''}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{order.totalPrice?.toLocaleString()} ETB</p>
                        <p className="text-sm text-coffee/40">{new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {ORDER_STATUSES.map(status => (
                        <button
                          key={status}
                          onClick={() => updateOrderStatus(order.id, status)}
                          className={`px-4 py-1 rounded-full text-xs font-bold transition-colors ${
                            order.status === status ? 'bg-cocoa text-cream' : 'bg-latte text-coffee hover:bg-latte/80'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-coffee">Reservations</h2>
            {reservations.length === 0 ? (
              <p className="text-coffee/40">No reservations yet.</p>
            ) : (
              <div className="space-y-4">
                {reservations.map(res => (
                  <div key={res.id} className="bg-cream border border-latte rounded-[16px] p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-bold text-coffee">{res.customerName}</p>
                        <p className="text-sm text-coffee/60">{res.phone} • {res.guests} guests</p>
                        <p className="text-sm text-coffee/60">{res.date} at {res.time}</p>
                        {res.notes && <p className="text-sm text-coffee/40 italic">{res.notes}</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {RESERVATION_STATUSES.map(status => (
                        <button
                          key={status}
                          onClick={() => updateReservationStatus(res.id, status)}
                          className={`px-4 py-1 rounded-full text-xs font-bold transition-colors ${
                            res.status === status ? 'bg-cocoa text-cream' : 'bg-latte text-coffee hover:bg-latte/80'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-coffee">Menu — Sold-out toggle</h2>
            {menuItems.length === 0 ? (
              <p className="text-coffee/40">No menu items loaded. Add items via the API or seed data.</p>
            ) : (
              <div className="space-y-3">
                {menuItems.map(item => (
                  <div key={item.id} className="bg-cream border border-latte rounded-[12px] p-4 flex items-center justify-between gap-4">
                    <div className="flex-grow">
                      <p className="font-bold text-coffee">{item.name}</p>
                      <p className="text-sm text-coffee/60">{item.category} • {item.price} ETB</p>
                    </div>
                    <button
                      onClick={() => toggleSoldOut(item.id)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                        item.isAvailable ? 'bg-leaf text-cream' : 'bg-berbere text-cream'
                      }`}
                    >
                      {item.isAvailable ? 'Available' : 'Sold out'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
