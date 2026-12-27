const PACKAGE = typeof import.meta.env.VITE_PACKAGE !== 'undefined'
  ? import.meta.env.VITE_PACKAGE
  : 'basic';

if (!['basic', 'standard'].includes(PACKAGE)) {
  throw new Error(`Invalid VITE_PACKAGE: "${PACKAGE}". Must be 'basic' or 'standard'.`);
}

export const brand = {
  name: 'Gebeta House',
  amharicName: 'ገበታ',
  phone: '+251 11 667 2434',
  address: 'Bole, near Edna Mall, Addis Ababa, Ethiopia',
  hours: {
    weekdays: '7:00 AM - 10:00 PM',
    weekends: '8:00 AM - 11:00 PM',
  },
  package: PACKAGE,
  isStandard: PACKAGE === 'standard',
  isBasic: PACKAGE === 'basic',
};
