import type { DrinkOption, MenuItem, ShippingOption } from '../types';

export const WHATSAPP_NUMBER = '6285121003320';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/piu.matcha/',
  threads: 'https://www.threads.com/@piu.matcha',
  tiktok: 'https://www.tiktok.com/@piu.matcha',
  handle: '@piu.matcha',
};

const asset = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const BRAND_ASSETS = {
  heroPour: asset('assets/aistudio/image_69ce500f.png'),
  pourVideo: asset('assets/aistudio/pour_0a98f539.mp4'),
  whiskingBowl: asset('assets/aistudio/image_a8d81462.png'),
  matchaCupCloseup: asset('assets/aistudio/image_d6600b12.png'),
  seaSaltMatchaPhoto: asset('assets/aistudio/image_b84a1949.png'),
  icedChocolatePhoto: asset('assets/aistudio/image_20214e24.png'),
  seaSaltChocolatePhoto: asset('assets/aistudio/image_e88e60d5.png'),
  milkyWayCoffeePhoto: asset('assets/aistudio/image_4a59e598.png'),
  mascotTin: asset('assets/aistudio/image_7d3bd152.png'),
  menuPoster: asset('assets/aistudio/image_6d5ab952.png'),
  communityStack: asset('assets/aistudio/image_d9dbe4be.png'),
  trayVideo: asset(
    'assets/aistudio/AQNuyIp2vzCDhw2eEQg7iFGL6Xa5HWGB7k-FFeBgaEgf3w5pFU85KXkgZcCOtn6asOBPn6IHJ6jR_g-DCacVB1qTMY75Q8Wf_c9a99b2f.mp4'
  ),
};

export const FREE_DELIVERY_THRESHOLD = 150000;

export const PROMO_CODES: Record<
  string,
  { label: string; type: 'percent' | 'shipping'; value: number }
> = {
  PIUMATCHA10: {
    label: 'Diskon 10% Semua Menu',
    type: 'percent',
    value: 0.1,
  },
  GRATISONGKIR: {
    label: 'Gratis Ongkir Same Day',
    type: 'shipping',
    value: 28000,
  },
};

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'pickup',
    name: 'Ambil di Home Café Bogor (Self-Pickup)',
    eta: 'No dine-in · Siap diracik dalam 15–20 menit',
    baseCost: 0,
  },
  {
    id: 'instant',
    name: 'Kurir Instan (GoSend / GrabExpress)',
    eta: 'Tiba 30–60 menit dengan 2 big square ice cubes terpisah',
    baseCost: 20000,
  },
  {
    id: 'sameday',
    name: 'Same Day Cold-Pack Delivery',
    eta: 'Pengiriman terjadwal dengan tas termal & ice gel',
    baseCost: 28000,
  },
];

export const MILK_OPTIONS: DrinkOption[] = [
  { id: 'fresh-milk', label: 'Fresh Milk', note: 'classic creamy & naturally smooth', extraPrice: 0 },
  { id: 'oat-milk', label: 'Oat Milk', note: 'warm nutty flavor & dairy-free', extraPrice: 8000 },
];

export const SUGAR_OPTIONS = ['No Sugar', 'Less Sugar', 'Normal'] as const;

export const NO_SUGAR_NOTES: Record<'matcha' | 'chocolate', string> = {
  matcha: 'for true matcha purists who love pure, bold, unsweetened umami',
  chocolate: 'for dark chocolate lovers who enjoy a deep, bittersweet cocoa kick',
};

export const OPENING_HOURS = [
  { day: 'Monday', hours: '10:00 – 22:00 WIB' },
  { day: 'Tuesday', hours: '10:00 – 22:00 WIB' },
  { day: 'Wednesday', hours: '10:00 – 22:00 WIB' },
  { day: 'Thursday', hours: '10:00 – 22:00 WIB' },
  { day: 'Friday', hours: '10:00 – 22:00 WIB' },
  { day: 'Saturday', hours: '10:00 – 22:00 WIB' },
  { day: 'Sunday', hours: '10:00 – 22:00 WIB' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'piu-signature-matcha-latte',
    name: 'Piu Signature Matcha Latte',
    subtitle: 'Marukyu Koyamaen Ceremonial · 2 Big Slow-Melting Ice Cubes',
    category: 'matcha',
    categoryLabel: 'Matcha',
    basePrice: 50000,
    description: 'creamy, umami-rich ceremonial matcha whisked over cold milk',
    fullDescription:
      'signature “piu” matcha latte. pure ceremonial matcha from japan, blended with rich creamy milk, and served with 2 big slow-melting ice cubes so every sip stays bold and creamy longer',
    tastingNotes: 'Bold ceremonial umami · Rich creamy milk · 2 big slow-melting ice cubes.',
    image: BRAND_ASSETS.matchaCupCloseup,
    imageAlt: 'Foto Piu Signature Matcha Latte berwarna hijau giok pekat dengan busa lembut di cup piu matcha',
    imageClassName: 'object-center',
    badgeText: 'MOST LIKED',
    hasMilk: true,
    sugarType: 'matcha',
  },
  {
    id: 'sea-salt-matcha-latte',
    name: 'Sea Salt Matcha Latte',
    subtitle: 'Matcha Latte + Velvety Sea Salt Cream Foam',
    category: 'matcha',
    categoryLabel: 'Matcha',
    basePrice: 57000,
    description: 'our signature matcha latte, topped with velvety sea salt cream foam',
    fullDescription:
      'our signature matcha latte, topped with velvety sea salt cream foam and dusted with pure Marukyu Koyamaen ceremonial powder.',
    tastingNotes: 'Umami matcha pekat · Velvety sea salt cream foam · Gurih lembut.',
    image: BRAND_ASSETS.seaSaltMatchaPhoto,
    imageAlt: 'Foto Sea Salt Matcha Latte Piu Matcha dengan lapisan sea salt cream dan taburan bubuk matcha',
    imageClassName: 'object-[50%_75%] scale-[1.06]',
    hasMilk: true,
    sugarType: 'matcha',
  },
  {
    id: 'milky-way-iced-coffee',
    name: 'Milky Way Iced Coffee',
    subtitle: 'Zero Bitterness · Extra Creamy',
    category: 'non_matcha',
    categoryLabel: 'Non-Matcha',
    basePrice: 30000,
    description: 'extra creamy, dreamy milk coffee—soft, sweet, and zero bitterness',
    fullDescription:
      'extra creamy, dreamy milk coffee—soft, sweet, and zero bitterness. no sweetness option—we crafted the default recipe for people who usually can’t drink coffee but still want to enjoy it.',
    tastingNotes: 'Extra creamy · Soft & sweet · Zero bitterness.',
    image: BRAND_ASSETS.milkyWayCoffeePhoto,
    imageAlt: 'Foto Milky Way Iced Coffee Piu Matcha dalam cup dingin dengan sleeve piu matcha',
    imageClassName: 'object-[78%_45%] scale-[1.14]',
    badgeText: 'NEW',
    hasMilk: false,
    sugarType: 'none',
    isCoffee: true,
  },
  {
    id: 'iced-chocolate',
    name: 'Iced Chocolate',
    subtitle: 'Smooth & Comforting',
    category: 'non_matcha',
    categoryLabel: 'Non-Matcha',
    basePrice: 35000,
    description: 'rich, comforting iced chocolate crafted smooth and cold',
    fullDescription:
      'rich, comforting iced chocolate crafted smooth and cold with balanced cocoa richness.',
    tastingNotes: 'Rich cocoa · Smooth & comforting · Segar dingin.',
    image: BRAND_ASSETS.icedChocolatePhoto,
    imageAlt: 'Foto Iced Chocolate Piu Matcha dalam cup dingin dengan sleeve piu matcha',
    imageClassName: 'object-[50%_28%] scale-[1.06]',
    hasMilk: false,
    sugarType: 'chocolate',
  },
  {
    id: 'sea-salt-iced-chocolate',
    name: 'Sea Salt Ice Chocolate',
    subtitle: 'Iced Chocolate + Velvety Sea Salt Foam',
    category: 'non_matcha',
    categoryLabel: 'Non-Matcha',
    basePrice: 42000,
    description: 'our iced chocolate, topped with velvety sea salt cream foam',
    fullDescription:
      'our iced chocolate, topped with velvety sea salt cream foam for a smooth, savory-sweet cocoa balance.',
    tastingNotes: 'Rich iced chocolate · Velvety sea salt cream foam.',
    image: BRAND_ASSETS.seaSaltChocolatePhoto,
    imageAlt: 'Foto Sea Salt Ice Chocolate Piu Matcha dengan lapisan krim sea salt di atas cokelat dingin',
    imageClassName: 'object-[22%_45%] scale-[1.14]',
    hasMilk: false,
    sugarType: 'chocolate',
  },
];
