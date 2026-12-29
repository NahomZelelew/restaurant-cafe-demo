import { IMG } from '../config/images';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * @typedef {Object} MenuItem
 * @property {number} id
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {string} description
 * @property {string|null} imageUrl
 * @property {boolean} isAvailable
 * @property {boolean} [isFasting]
 */

const MOCK_MENU = [
  // Hot Drinks
  { id: 1, name: 'Ethiopian Macchiato', category: 'Hot Drinks', price: 65, description: 'Rich double-shot Yirgacheffe espresso layered with velvety steamed milk.', imageUrl: IMG.macchiato, isAvailable: true, isFasting: true },
  { id: 2, name: 'Traditional Jebena Buna', category: 'Hot Drinks', price: 60, description: 'Freshly roasted organic Ethiopian Arabica brewed in a clay jebena, served with popcorn.', imageUrl: IMG.jebenaBuna, isAvailable: true, isFasting: true },
  { id: 3, name: 'Spiced Ethiopian Tea (Shai)', category: 'Hot Drinks', price: 50, description: 'Black tea infused with fresh cinnamon, cloves, and cardamom.', imageUrl: IMG.shai, isAvailable: true, isFasting: true },

  // Cold Drinks
  { id: 4, name: 'Layered Spris Juice', category: 'Cold Drinks', price: 160, description: 'Thick fresh layers of ripe avocado, mango, and papaya served with a slice of lime.', imageUrl: IMG.spris, isAvailable: true, isFasting: true },

  // Breakfast
  { id: 5, name: 'Special Beef Firfir', category: 'Breakfast', price: 260, description: 'Shredded injera tossed in spicy berbere beef stew, topped with a boiled egg and fresh ayib.', imageUrl: IMG.beefFirfir, isAvailable: true, isFasting: false },
  { id: 6, name: 'Chechebsa with Honey & Butter', category: 'Breakfast', price: 210, description: 'Pan-fried flatbread pieces tossed in spiced niter kibbeh and drizzled with pure Tigray honey.', imageUrl: IMG.chechebsa, isAvailable: true, isFasting: false },
  { id: 7, name: 'Ful Medames Special', category: 'Breakfast', price: 190, description: 'Slow-cooked fava beans topped with diced tomatoes, onions, green chili, yogurt, and olive oil.', imageUrl: IMG.fulMedames, isAvailable: true, isFasting: true },

  // Main Dishes
  { id: 8, name: 'Rosemary Beef Tibs', category: 'Main Dishes', price: 480, description: 'Tender cubes of prime beef sautéed with fresh rosemary, onions, garlic, and jalapeños.', imageUrl: IMG.beefTibs, isAvailable: true, isFasting: false },
  { id: 9, name: 'Doro Wat', category: 'Main Dishes', price: 550, description: 'Slow-simmered spiced chicken drumstick in rich berbere onion sauce with a boiled egg and injera.', imageUrl: IMG.doroWat, isAvailable: true, isFasting: false },
  { id: 10, name: 'Beyaynetu Fasting Platter', category: 'Main Dishes', price: 340, description: 'Colorful vegan combination of misir wat, kik alicha, gomen, shiro, and beetroot salad on teff injera.', imageUrl: IMG.beyaynetu, isAvailable: true, isFasting: true },

  // Modern
  { id: 11, name: 'Signature House Double Burger', category: 'Modern', price: 520, description: 'Juicy double beef patty with melted cheddar, caramelized onions, house sauce, and crispy fries.', imageUrl: IMG.burger, isAvailable: true, isFasting: false },
  { id: 12, name: 'Club Sandwich & Fries', category: 'Modern', price: 420, description: 'Triple-decker toasted sandwich with grilled chicken, egg, cheese, crisp lettuce, and golden fries.', imageUrl: IMG.clubSandwich, isAvailable: true, isFasting: false },
];

export const api = {
  async getMenu() {
    if (USE_MOCKS) {
      let stored = JSON.parse(localStorage.getItem('mock_menu') || 'null');
      if (!stored) {
        stored = MOCK_MENU.map(m => ({ ...m }));
        localStorage.setItem('mock_menu', JSON.stringify(stored));
      }
      return { success: true, data: stored };
    }
    const res = await fetch(`${API_BASE_URL}/menu`);
    return res.json();
  },

  async createReservation(data) {
    if (USE_MOCKS) {
      const reservations = JSON.parse(localStorage.getItem('mock_reservations') || '[]');
      const newReservation = { ...data, id: Date.now(), status: 'PENDING' };
      reservations.push(newReservation);
      localStorage.setItem('mock_reservations', JSON.stringify(reservations));
      return { success: true, data: newReservation };
    }
    const res = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async createOrder(orderData) {
    if (USE_MOCKS) {
      const menuItems = JSON.parse(localStorage.getItem('mock_menu') || '[]');
      const orders = JSON.parse(localStorage.getItem('mock_orders') || '[]');
      const suffix = Math.random().toString(36).substring(2, 8).toUpperCase();
      const orderCode = `ORD-${suffix}`;
      const enrichedItems = orderData.items.map(i => {
        const menuItem = menuItems.find(m => m.id === i.menuItemId);
        return {
          menuItemId: i.menuItemId,
          name: menuItem ? menuItem.name : 'Unknown',
          price: menuItem ? menuItem.price : 0,
          quantity: i.quantity,
        };
      });
      const totalPrice = enrichedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const newOrder = {
        id: Date.now(),
        orderCode,
        customerName: orderData.customerName,
        phone: orderData.phone,
        orderType: orderData.orderType,
        tableNumber: orderData.tableNumber,
        address: orderData.address,
        items: enrichedItems,
        totalCount: enrichedItems.reduce((sum, i) => sum + i.quantity, 0),
        totalPrice,
        status: 'PENDING',
        paymentStatus: orderData.paymentMethod === 'CASH' ? 'UNPAID' : 'PENDING',
        createdAt: new Date().toISOString(),
      };
      orders.unshift(newOrder);
      localStorage.setItem('mock_orders', JSON.stringify(orders));
      return { success: true, data: newOrder };
    }
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    return res.json();
  },

  async payDemo(orderCode, provider) {
    if (USE_MOCKS) {
      const orders = JSON.parse(localStorage.getItem('mock_orders') || '[]');
      const order = orders.find(o => o.orderCode === orderCode);
      if (!order) return { success: false, message: 'Order not found' };
      order.paymentStatus = 'PAID';
      order.paymentMethod = provider;
      localStorage.setItem('mock_orders', JSON.stringify(orders));
      return { success: true, paymentStatus: 'PAID', orderCode };
    }
    const res = await fetch(`${API_BASE_URL}/payments/demo/pay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderCode, provider }),
    });
    return res.json();
  },

  async verifyChapa(txRef) {
    if (USE_MOCKS) {
      const orders = JSON.parse(localStorage.getItem('mock_orders') || '[]');
      const order = orders.find(o => o.chapaTxRef === txRef);
      if (!order) return { success: false, message: 'Transaction not found' };
      order.paymentStatus = 'PAID';
      localStorage.setItem('mock_orders', JSON.stringify(orders));
      return { success: true, paymentStatus: 'PAID', orderCode: order.orderCode };
    }
    const res = await fetch(`${API_BASE_URL}/payments/chapa/verify/${txRef}`);
    return res.json();
  }
};
