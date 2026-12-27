const PACKAGE = typeof import.meta.env.VITE_PACKAGE !== 'undefined'
  ? import.meta.env.VITE_PACKAGE
  : 'basic';

if (!['basic', 'standard'].includes(PACKAGE)) {
  throw new Error(`Invalid VITE_PACKAGE: "${PACKAGE}". Must be 'basic' or 'standard'.`);
}

export const brand = {
  name: 'Gebeta House',
  amharicName: 'ገበታ',
  phone: '+251 900 000 000',
  address: 'Bole, Addis Ababa (sample)',
  hours: {
    daily: '7:00 AM - 11:00 PM daily',
  },
  package: PACKAGE,
  isStandard: PACKAGE === 'standard',
  isBasic: PACKAGE === 'basic',
};
