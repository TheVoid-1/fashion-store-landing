// SHOP DETAILS: everything the shop owner changes lives in this one file.
// Values starting with PLACEHOLDER(...) are unknown facts: they render with a dashed underline.
export const PLACEHOLDER = (text) => ({ placeholder: text });

export const config = {
  brand: 'ODRA', // placeholder brand name
  heroNext: 'COAT', // the word that slides in behind the model
  description: 'Clothing store. Coats and everyday clothes, to try on in the shop.',
  heroLine: 'Coats and everyday clothes. Try them on in the shop.',
  statement: {
    title: 'Start with the coat',
    text: 'Long, short, black or pale. Bring what you already wear and try it over that.',
    photo: '16832529',
    alt: 'Model in a black double-breasted coat, facing the camera',
  },
  // Sample pieces that match the sample photos. Replace with the shop's real products and prices.
  listNote: 'Sample pieces and photos. The shop’s own products and prices go here.',
  categories: ['Coats', 'Trench coats', 'Knitwear', 'Trousers'],
  products: [
    { category: 'Coats', name: 'Long black coat', price: PLACEHOLDER('Price') },
    { category: 'Coats', name: 'Double-breasted coat', price: PLACEHOLDER('Price') },
    { category: 'Coats', name: 'Short black coat', price: PLACEHOLDER('Price') },
    { category: 'Coats', name: 'White coat', price: PLACEHOLDER('Price') },
    { category: 'Trench coats', name: 'Belted trench', price: PLACEHOLDER('Price') },
    { category: 'Trench coats', name: 'Pale trench', price: PLACEHOLDER('Price') },
    { category: 'Trench coats', name: 'Soft wrap coat', price: PLACEHOLDER('Price') },
    { category: 'Knitwear', name: 'High-neck knit', price: PLACEHOLDER('Price') },
    { category: 'Trousers', name: 'Wide trousers', price: PLACEHOLDER('Price') },
  ],
  // Large photos, in page order. `product` is the caption, taken from the list above.
  collection: [
    { photo: '20087351', product: 'White coat', alt: 'Model crouching in a white coat on a black backdrop' },
    { photo: '20496636', product: 'Long black coat', alt: 'Model in a long black coat in a narrow cobbled street' },
    { photo: '27051909', product: 'Short black coat', alt: 'Model crouching in a short black coat and jeans' },
    { photo: '26100318', product: 'Pale trench', alt: 'Model in a pale double-breasted trench coat' },
    { photo: '20868085', product: 'Soft wrap coat', alt: 'Model in profile, coat slipped off one shoulder over a knit' },
    { photo: '12324552', product: 'High-neck knit', alt: 'Model in a high-neck knit and wide trousers with a white coat over one shoulder' },
  ],
  store: {
    address: PLACEHOLDER('Street address'),
    city: PLACEHOLDER('City'),
    hours: PLACEHOLDER('Opening hours'),
    phone: PLACEHOLDER('Phone number'), // replace with a string such as '+00 000 000 00' to get a call link
  },
};
