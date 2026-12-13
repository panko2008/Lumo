import { Injectable, computed, effect, signal } from '@angular/core';
import { Product } from '../models/models';
import { findProduct } from '../data/mock-data';

export interface CartEntry {
  productId: number;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
  total: number;
}

const STORAGE_KEY = 'lumo-cart';
const FREE_SHIPPING_FROM = 40;
const SHIPPING_PRICE = 3.9;

/**
 * Košarica – hrani izdelke in količine v signalu.
 * Vsebina se shrani v localStorage, zato ostane tudi po osvežitvi strani.
 * V nadaljnjem razvoju se bo košarica ob prijavi sinhronizirala s strežnikom.
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly entries = signal<CartEntry[]>(this.load());

  /** Postavke košarice z izdelkom in znesko vrstice. */
  readonly lines = computed<CartLine[]>(() =>
    this.entries()
      .map((e) => ({ product: findProduct(e.productId), quantity: e.quantity }))
      .filter((l): l is { product: Product; quantity: number } => !!l.product)
      .map((l) => ({ ...l, total: l.product.price * l.quantity })),
  );

  /** Skupno število kosov (za značko v glavi). */
  readonly count = computed(() => this.entries().reduce((s, e) => s + e.quantity, 0));
  readonly subtotal = computed(() => this.lines().reduce((s, l) => s + l.total, 0));
  readonly shipping = computed(() =>
    this.subtotal() === 0 || this.subtotal() >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PRICE,
  );
  readonly total = computed(() => this.subtotal() + this.shipping());

  constructor() {
    // ob vsaki spremembi shrani košarico
    effect(() => this.save(this.entries()));
  }

  add(product: Product, quantity = 1): void {
    this.entries.update((list) => {
      const existing = list.find((e) => e.productId === product.id);
      if (existing) {
        const qty = Math.min(product.stock, existing.quantity + quantity);
        return list.map((e) => (e.productId === product.id ? { ...e, quantity: qty } : e));
      }
      return [...list, { productId: product.id, quantity: Math.min(product.stock, quantity) }];
    });
  }

  setQuantity(productId: number, quantity: number): void {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }
    this.entries.update((list) =>
      list.map((e) => (e.productId === productId ? { ...e, quantity } : e)),
    );
  }

  remove(productId: number): void {
    this.entries.update((list) => list.filter((e) => e.productId !== productId));
  }

  clear(): void {
    this.entries.set([]);
  }

  has(productId: number): boolean {
    return this.entries().some((e) => e.productId === productId);
  }

  private load(): CartEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartEntry[]) : [];
    } catch {
      return [];
    }
  }

  private save(list: CartEntry[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // localStorage ni na voljo – košarica deluje samo do osvežitve strani
    }
  }
}
