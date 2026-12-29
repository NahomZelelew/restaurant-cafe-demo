/**
 * Image URLs for Gebeta House demo
 * All images are from Wikimedia Commons (CC BY or CC BY-SA licensed)
 * Replace with local paths when real photos are ready: "images/filename.jpg"
 */

export const IMG = {
  // ===========================================
  // MENU ITEMS (used in api.js MOCK_MENU)
  // ===========================================

  // Hot Drinks
  macchiato: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',
  jebenaBuna: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg',
  shai: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',

  // Cold Drinks
  spris: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',

  // Breakfast
  beefFirfir: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  chechebsa: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',
  fulMedames: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',

  // Main Dishes
  beefTibs: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  doroWat: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stews.jpg',
  beyaynetu: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',

  // Modern
  burger: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  clubSandwich: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',

  // ===========================================
  // HOME PAGE HERO IMAGES
  // ===========================================

  hero: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  ceremony: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg',
  story: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',

  // Gallery images
  gallery1: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  gallery2: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg',
  gallery3: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',
  gallery4: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  gallery5: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg',

  // Favorites (used in HomePage)
  doroWatFavorite: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  beyaynetuFasting: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Injera_from_ivory_teff.jpg',
  beefTibsFavorite: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Injera_with_eight_kinds_of_stew.jpg',
  jebenaBunaFavorite: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Ethiopian_coffee_ceremony_-_Addis_Ababa.jpg',
};

/**
 * Helper to get image URL with fallback
 * @param {string} key - Image key from IMG object
 * @param {string} fallback - Optional custom fallback
 */
export function getImage(key, fallback) {
  return IMG[key] || fallback || `No image: ${key}`;
}