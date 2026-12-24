// The photo sections, in the order they appear: [key, name]
const PHOTO_STYLES = [
  ['food', 'Food'],
  ['wedding', 'Weddings'],
  ['event', 'Events'],
];

// Every photo on the site. Edit this list to add, remove or reorder photos.
//
// id      names the files: media/photos/thumb/<id>.jpg (9:16, for the wall) and media/photos/full/<id>.jpg (the whole picture)
// size    width and height of the whole picture, in pixels
const PHOTOS = [
  { id: 'caprese-1',   style: 'food',    name: 'The Pull',      client: 'Caprese',    size: [1125, 2000], alt: 'A slice of pizza lifted out of its box, melted cheese stretching down to the pie' },
  { id: 'caprese-2',   style: 'food',    name: 'Full Flame',    client: 'Caprese',    size: [1125, 2000], alt: 'A pan on the stove with tall flames and steam rising from it' },
  { id: 'caprese-3',   style: 'food',    name: 'The Pour',      client: 'Caprese',    size: [1125, 2000], alt: 'Green sauce poured from a spoon into a baked pizza crust' },
  { id: 'caprese-4',   style: 'food',    name: 'The Toss',      client: 'Caprese',    size: [1125, 2000], alt: 'A chef tossing pasta in a pan over an open flame' },
  { id: 'caprese-5',   style: 'food',    name: 'First Layer',   client: 'Caprese',    size: [1125, 2000], alt: 'Cheese grated over a pizza base with tomato sauce' },
  { id: 'mojito',      style: 'food',    name: 'Blue Mint',     client: 'Drinks',     size: [1080, 1326], alt: 'A blue drink with ice, mint and lemon in a glass mug' },
  { id: 'milkshakes',  style: 'food',    name: 'Loaded Shakes', client: 'Drinks',     size: [1080, 1350], alt: 'Two milkshakes topped with cream, cake, cookies and candy' },

  { id: 'bride-smile', style: 'wedding', name: 'The Bride',     client: 'Wedding',    size: [446, 1000],  alt: 'A bride smiling among white fans, in black and white' },
  { id: 'necklace',    style: 'wedding', name: 'Details',       client: 'Wedding',    size: [508, 766],   alt: 'Close view of a pearl necklace, an earring and a ring on a bride' },
  { id: 'bride-fan',   style: 'wedding', name: 'The Fan',       client: 'Wedding',    size: [502, 1000],  alt: 'A bride dancing with a fan raised, in black and white' },
  { id: 'blue-dress',  style: 'wedding', name: 'Blue Dress',    client: 'Wedding',    size: [1080, 1346], alt: 'A bride in an embroidered blue dress with pearl jewellery' },
  { id: 'mirror',      style: 'wedding', name: 'The Mirror',    client: 'Wedding',    size: [1080, 1346], alt: 'A bride seen in a mirror with Arabic writing on it, in black and white' },

  { id: 'violin',      style: 'event',   name: 'Spotlight',     client: 'Stage',      size: [1333, 2000], alt: 'A man in a hat playing the violin among a seated audience' },
  { id: 'dusk',        style: 'event',   name: 'Dusk Jump',     client: 'Fitness',    size: [1333, 2000], alt: 'A trainer in jumping boots on a stage at dusk, palm trees behind' },
  { id: 'graduation',  style: 'event',   name: 'Golden Steps',  client: 'Graduation', size: [1066, 1599], alt: 'Two graduates walking under a pergola with purple smoke' },
  { id: 'zumba',       style: 'event',   name: 'Hands Up',      client: 'Zumba',      size: [1333, 2000], alt: 'A Zumba instructor shouting with both arms raised' },
];
