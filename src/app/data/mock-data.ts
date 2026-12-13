import {
  faLightbulb,
  faKeyboard,
  faSeedling,
  faGamepad,
  faHeadphones,
  faMobileScreen,
  faPlug,
  faClock,
  faImage,
  faWandMagicSparkles,
  faMoon,
  faRug,
  faComputerMouse,
} from '@fortawesome/free-solid-svg-icons';
import { Category, Order, Product, User } from '../models/models';

/**
 * Statični (testni) podatki.
 * V naslednji fazi jih bo zamenjal REST API (Node.js + podatkovna baza).
 */

export const CATEGORIES: Category[] = [
  {
    slug: 'razsvetljava',
    number: '01',
    name: 'Razsvetljava',
    description: 'RGB LED trakovi, namizne in nočne lučke za pravo vzdušje.',
    icon: faLightbulb,
  },
  {
    slug: 'desk-setup',
    number: '02',
    name: 'Desk setup',
    description: 'Podloge, stojala in organizatorji za urejeno delovno mizo.',
    icon: faKeyboard,
  },
  {
    slug: 'dekoracija',
    number: '03',
    name: 'Dekoracija',
    description: 'Umetne rože, stenske slike in ure, ki sobi dajo karakter.',
    icon: faSeedling,
  },
  {
    slug: 'gaming',
    number: '04',
    name: 'Gaming dodatki',
    description: 'Stojala za kontrolerje, RGB podloge in dodatki za gaming kotiček.',
    icon: faGamepad,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'RGB namizna lučka',
    description:
      'Moderna namizna lučka s 16 milijoni barv, nastavljivo svetlostjo in upravljanjem prek aplikacije. Idealna za delovno mizo ali nočno omarico.',
    price: 24.99,
    category: 'razsvetljava',
    stock: 18,
    icon: faLightbulb,
    tone: '#e7e1ff',
  },
  {
    id: 2,
    name: 'RGB LED trak 5 m',
    description:
      'Samolepilni LED trak dolžine 5 m z daljinskim upravljalnikom in glasbenim načinom. Enostavna montaža za mizo, posteljo ali TV.',
    price: 29.99,
    category: 'razsvetljava',
    stock: 25,
    icon: faWandMagicSparkles,
    tone: '#ece6ff',
  },
  {
    id: 3,
    name: 'Nočna lučka Luna',
    description:
      'Topla nočna lučka v obliki lune s tremi stopnjami svetlosti in vgrajeno baterijo.',
    price: 17.99,
    category: 'razsvetljava',
    stock: 9,
    icon: faMoon,
    tone: '#e5e7f8',
  },
  {
    id: 4,
    name: 'Podloga za mizo XL',
    description:
      'Velika podloga za mizo (90 × 40 cm) iz vodoodpornega materiala z nedrsečo podlago. Prostor za tipkovnico in miško.',
    price: 19.99,
    category: 'desk-setup',
    stock: 30,
    icon: faRug,
    tone: '#e4e8f7',
  },
  {
    id: 5,
    name: 'Stojalo za telefon',
    description: 'Aluminijasto stojalo z nastavljivim kotom, primerno za vse velikosti telefonov.',
    price: 12.99,
    category: 'desk-setup',
    stock: 40,
    icon: faMobileScreen,
    tone: '#eae6f4',
  },
  {
    id: 6,
    name: 'Organizator kablov',
    description: 'Komplet sponk in kanala za kable, ki poskrbi za čisto in urejeno delovno mizo.',
    price: 9.99,
    category: 'desk-setup',
    stock: 55,
    icon: faPlug,
    tone: '#e9e3ff',
  },
  {
    id: 7,
    name: 'Umetna roža v loncu',
    description: 'Realistična umetna rastlina v keramičnem loncu, ki ne potrebuje zalivanja.',
    price: 15.99,
    category: 'dekoracija',
    stock: 14,
    icon: faSeedling,
    tone: '#e6f2ea',
  },
  {
    id: 8,
    name: 'Stenska ura Minimal',
    description: 'Tiha stenska ura minimalističnega videza s premerom 30 cm.',
    price: 22.99,
    category: 'dekoracija',
    stock: 7,
    icon: faClock,
    tone: '#efe9f7',
  },
  {
    id: 9,
    name: 'Stenska slika Neon City',
    description: 'Platno 50 × 70 cm z motivom neonskega mesta, pripravljeno za obešanje.',
    price: 34.99,
    category: 'dekoracija',
    stock: 5,
    icon: faImage,
    tone: '#e8e4fb',
  },
  {
    id: 10,
    name: 'Stojalo za slušalke',
    description:
      'Stabilno stojalo za slušalke z RGB osvetlitvijo in dvema USB priključkoma.',
    price: 14.99,
    category: 'gaming',
    stock: 22,
    icon: faHeadphones,
    tone: '#ebe7f3',
  },
  {
    id: 11,
    name: 'Stojalo za kontroler',
    description: 'Dvojno stojalo za kontrolerje s polnilno postajo in LED indikatorjem.',
    price: 21.99,
    category: 'gaming',
    stock: 12,
    icon: faGamepad,
    tone: '#e6e1ff',
  },
  {
    id: 12,
    name: 'RGB gaming podloga',
    description: 'Gaming podloga z RGB robom, 10 svetlobnimi učinki in gladko površino.',
    price: 27.99,
    category: 'gaming',
    stock: 16,
    icon: faComputerMouse,
    tone: '#e3e6fb',
  },
];

export const FEATURED_PRODUCT_IDS = [1, 4, 10];

export const DEMO_USER: User = {
  id: 1,
  name: 'Ana Novak',
  email: 'ana.novak@example.com',
  role: 'user',
};

export const USERS: User[] = [
  DEMO_USER,
  { id: 2, name: 'Marko Kranjc', email: 'marko.kranjc@example.com', role: 'user' },
  { id: 3, name: 'Admin LUMO', email: 'admin@lumo.si', role: 'admin' },
];

/** Vsebina košarice (statični prikaz). */
export const CART_ITEMS = [
  { productId: 1, quantity: 1 },
  { productId: 4, quantity: 2 },
  { productId: 10, quantity: 1 },
];

export const ORDERS: Order[] = [
  {
    id: 1024,
    userId: 1,
    orderDate: '2026-11-28',
    total: 64.97,
    status: 'Dostavljeno',
    items: [
      { productId: 1, quantity: 1, unitPrice: 24.99 },
      { productId: 4, quantity: 2, unitPrice: 19.99 },
    ],
  },
  {
    id: 1031,
    userId: 1,
    orderDate: '2026-12-05',
    total: 36.98,
    status: 'Poslano',
    items: [
      { productId: 10, quantity: 1, unitPrice: 14.99 },
      { productId: 11, quantity: 1, unitPrice: 21.99 },
    ],
  },
  {
    id: 1035,
    userId: 2,
    orderDate: '2026-12-10',
    total: 29.99,
    status: 'V obdelavi',
    items: [{ productId: 2, quantity: 1, unitPrice: 29.99 }],
  },
];

export function findProduct(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
