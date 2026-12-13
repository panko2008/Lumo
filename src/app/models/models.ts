import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/**
 * Podatkovni modeli aplikacije LUMO.
 * Ujemajo se z načrtovanim ER modelom (USERS, PRODUCTS, ORDERS, ORDER_ITEMS).
 * Polje `icon` in `tone` sta samo za prikaz (namesto prave slike izdelka).
 */

export type CategorySlug = 'razsvetljava' | 'desk-setup' | 'dekoracija' | 'gaming';

export interface Category {
  slug: CategorySlug;
  number: string;
  name: string;
  description: string;
  icon: IconDefinition;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: CategorySlug;
  stock: number;
  icon: IconDefinition;
  tone: string;
}

export type UserRole = 'guest' | 'user' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export type OrderStatus = 'V obdelavi' | 'Poslano' | 'Dostavljeno' | 'Preklicano';

export interface OrderItem {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: number;
  userId: number;
  orderDate: string;
  total: number;
  status: OrderStatus;
  items: OrderItem[];
}
