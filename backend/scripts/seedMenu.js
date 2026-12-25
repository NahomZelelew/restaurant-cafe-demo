import 'dotenv/config';
import { pool } from '../config/db.js';

const MENU_ITEMS = [
  // Hot & Cold Drinks
  {
    name: 'Ethiopian Macchiato',
    category: 'Hot Drinks',
    price: 65.00,
    description: 'Rich double-shot Yirgacheffe espresso layered with velvety steamed milk.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Traditional Jebena Buna',
    category: 'Hot Drinks',
    price: 60.00,
    description: 'Freshly roasted organic Ethiopian Arabica brewed in a clay jebena, served with popcorn.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Spiced Ethiopian Tea (Shai)',
    category: 'Hot Drinks',
    price: 50.00,
    description: 'Black tea infused with fresh cinnamon, cloves, and cardamom.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Layered Spris Juice',
    category: 'Cold Drinks',
    price: 160.00,
    description: 'Thick fresh layers of ripe avocado, mango, and papaya served with a slice of lime.',
    imageUrl: 'https://unsplash.com',
  },

  // Breakfast
  {
    name: 'Special Beef Firfir',
    category: 'Breakfast',
    price: 260.00,
    description: 'Shredded injera tossed in spicy berbere beef stew, topped with a boiled egg and fresh ayib.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Chechebsa with Honey & Butter',
    category: 'Breakfast',
    price: 210.00,
    description: 'Pan-fried flatbread pieces tossed in spiced niter kibbeh and drizzled with pure Tigray honey.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Ful Medames Special',
    category: 'Breakfast',
    price: 190.00,
    description: 'Slow-cooked fava beans topped with diced tomatoes, onions, green chili, yogurt, and olive oil.',
    imageUrl: 'https://unsplash.com',
  },

  // Traditional & Modern Main Dishes
  {
    name: 'Rosemary Beef Tibs',
    category: 'Main Dishes',
    price: 480.00,
    description: 'Tender cubes of prime beef sautéed with fresh rosemary, onions, garlic, and jalapeños.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Doro Wat',
    category: 'Main Dishes',
    price: 550.00,
    description: 'Slow-simmered spiced chicken drumstick in rich berbere onion sauce with a boiled egg and injera.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Beyaynetu Fasting Platter',
    category: 'Main Dishes',
    price: 340.00,
    description: 'Colorful vegan combination of misir wat, kik alicha, gomen, shiro, and beetroot salad on teff injera.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Signature House Double Burger',
    category: 'Modern',
    price: 520.00,
    description: 'Juicy double beef patty with melted cheddar, caramelized onions, house sauce, and crispy fries.',
    imageUrl: 'https://unsplash.com',
  },
  {
    name: 'Club Sandwich & Fries',
    category: 'Modern',
    price: 420.00,
    description: 'Triple-decker toasted sandwich with grilled chicken, egg, cheese, crisp lettuce, and golden fries.',
    imageUrl: 'https://unsplash.com',
  },
];

try {
  let inserted = 0;

  for (const item of MENU_ITEMS) {
    const [result] = await pool.execute(
      `INSERT INTO menu_items (name, category, price, description, image_url, is_available)
       SELECT ?, ?, ?, ?, ?, TRUE FROM DUAL
       WHERE NOT EXISTS (SELECT 1 FROM menu_items WHERE name = ?)`,
      [item.name, item.category, item.price, item.description, item.imageUrl, item.name]
    );
    inserted += result.affectedRows;
  }

  console.log(`Menu seed complete: ${inserted} new items added (${MENU_ITEMS.length - inserted} already existed).`);
} catch (error) {
  console.error('Menu seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}