export const SHOP = 'https://crumblepakistan.com';
export const product = (h) => `${SHOP}/products/${h}`;

/* single-flavour boxes · copy condensed from crumblepakistan.com product pages */
export const FLAVOURS = [
  { h: 'classic-chocolate-chip', name: 'Classic Chocolate Chip', tag: 'Best Seller', bg: '#f3e2c4', ink: '#3a230f',
    note: 'Melty, gooey chocolate with golden, buttery crisp edges. The timeless favourite.' },
  { h: 'chocolate-hazelnut-filled', name: 'Chocolate Hazelnut Filled', bg: '#e9d2b8', ink: '#3b2012',
    note: 'A soft, warm hazelnut centre wrapped in a crisp, sugary shell.' },
  { h: 'lotus-lava', name: 'Lotus Lava', bg: '#f0d3a8', ink: '#4a2a0c',
    note: 'Caramel-infused dough, white chocolate chunks and a molten Lotus Biscoff heart.' },
  { h: 'kunafa-chocolate', name: 'Kunafa Chocolate', tag: 'New', bg: '#dfe3c6', ink: '#27301a',
    note: 'Crispy shredded kunafa and smooth pistachio cream inside a rich chocolate cookie.' },
  { h: 'double-chocolate', name: 'Double Chocolate', bg: '#d9c1ae', ink: '#2a140a',
    note: 'Serious cocoa, overflowing with chocolate chunks. Only for true chocolate addicts.' },
  { h: 'midnight-cookies-cream', name: 'Midnight Cookies & Cream', bg: '#cfd0e6', ink: '#12123a',
    note: 'A deep cookies & cream base loaded with white and dark chocolate chips.' },
  { h: 'chocolate-chip-walnut', name: 'Chocolate Chip Walnut', bg: '#eadcc1', ink: '#3a2812',
    note: 'Chocolate chunks meet roasted walnuts in a buttery, golden-brown cookie.' },
  { h: 'peanut-butter', name: 'Peanut Butter', bg: '#f1d9b0', ink: '#43260d',
    note: 'Creamy peanut butter, chocolate chunks and roasted peanuts in a cocoa dough.' },
];

export const BOXES = [
  { h: 'the-royal-assortment', name: 'The Royal Assortment', tag: 'Special Edition', note: 'Our four richest, most flavour-packed cookies in one stunning box.' },
  { h: 'signature-assortment', name: 'Signature Assortment', note: 'All four originals: Lotus Lava, Kunafa, Hazelnut and more, in one box.' },
  { h: 'chocolate-lovers-assortment', name: "Chocolate Lovers' Assortment", note: 'Every chocolate creation we make. Because you deserve it all.' },
];

export const CARDS = [
  { h: 'custom-message-card', name: 'Custom Message' },
  { h: 'happy-birthday', name: 'Happy Birthday' },
  { h: 'hearts', name: 'Hearts' },
  { h: 'just-for-you', name: 'Just For You' },
  { h: 'congratulation', name: 'Congrats!' },
];

/* the road from a GIKI dorm room to the rest of Pakistan (copy from Our Story) */
export const STOPS = [
  { k: 'giki', city: 'GIKI', area: 'Where it began', text: 'Fuelled by a passion for baking and true family spirit, Crumble started in a small GIKI dorm room, which soon became a humble countertop display.' },
  { k: 'chaklala', city: 'Chaklala Scheme 3', area: 'Rawalpindi', text: 'Demand for our hand-made cookies pushed us from a home-based setup to a commercial outlet in Chaklala. The moment Crumble was born, officially.' },
  { k: 'f11', city: 'F-11', area: 'Islamabad', text: 'The love for our warm chocolate chip cookies spread to Islamabad, and we opened in the hub of F-11.' },
  { k: 'blue', city: 'Blue Area', area: 'Islamabad', text: 'A local favourite now, Crumble made its way to the very heart of Islamabad.' },
  { k: 'i8', city: 'I-8', area: 'Islamabad', text: 'Our signature flavours arrived in the vibrant community of I-8.' },
  { k: 'johar', city: 'Johar Town', area: 'Lahore', text: 'Beyond Islamabad for the first time: Lahore, with our Johar Town outlet.' },
  { k: 'mmalam', city: 'MM Alam Road', area: 'Lahore', text: 'Into the heart of Lahore’s culinary scene, serving our signature flavours on MM Alam.' },
  { k: 'fsd', city: 'Heaven Habitat', area: 'Faisalabad', text: 'A new home on Heaven Habitat Service Road, Faisalabad.' },
  { k: 'psh', city: 'Hayatabad', area: 'Peshawar', text: 'Our signature menu, and our commitment to it, came to Peshawar.' },
  { k: 'mul', city: 'GreenTower Estate', area: 'Multan', text: 'Our footprint keeps growing, with a warm new presence in Multan.' },
  { k: 'grw', city: 'Satellite Town', area: 'Gujranwala', text: 'Bringing culinary excellence, and cookies, to Gujranwala.' },
  { k: 'khi', city: 'Your city?', area: 'What’s next', text: 'Every week new boxes ship nationwide. The next Crumble could be around your corner.', next: true },
];

export const TESTIMONIALS = [
  { q: 'Ordered Crumble’s corporate gift boxes for New Year’s: absolute GAME CHANGER! Their team was fast, efficient, and delivered cookie perfection. Our clients are still raving about them!', n: 'Shazya', r: 'Key Recruiter, Dignos' },
  { q: 'Crumble nailed it for our team’s milestone celebration. Coordination was smooth, delivery was right on schedule, and the cookies were out of this world.', n: 'Fatima Khan', r: 'Marketing Manager, Hive Solutions' },
  { q: 'We needed gifts for our clients and gave Crumble a try. Best decision ever! If you’re looking for memorable gifts for employees or clients, Crumble cookies are the best.', n: 'Bilal Shaik', r: 'Marketing Manager' },
];
