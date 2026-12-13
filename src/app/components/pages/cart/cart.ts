import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLock, faArrowLeft, faCartShopping, faTrashCan, faTag } from '@fortawesome/free-solid-svg-icons';
import { PRODUCTS } from '../../../data/mock-data';
import { CartService } from '../../../services/cart.service';
import { PageHeader } from '../../shared/page-header/page-header';
import { CartItem } from '../../shared/cart-item/cart-item';
import { ProductCard } from '../../shared/product-card/product-card';
import { SectionTitle } from '../../shared/section-title/section-title';

/** Testne kode za popust (na strežniku jih bo preverjal API). */
const DISCOUNT_CODES: Record<string, number> = { LUMO10: 0.1, LUMO20: 0.2 };

@Component({
  selector: 'app-cart',
  imports: [
    CurrencyPipe,
    RouterLink,
    MatButtonModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    FaIconComponent,
    PageHeader,
    CartItem,
    ProductCard,
    SectionTitle,
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  protected readonly cart = inject(CartService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  protected readonly faLock = faLock;
  protected readonly faArrowLeft = faArrowLeft;
  protected readonly faCartShopping = faCartShopping;
  protected readonly faTrashCan = faTrashCan;
  protected readonly faTag = faTag;

  /** Uporabljena koda za popust (prazno = brez popusta). */
  protected readonly appliedCode = signal('');
  protected readonly discount = computed(
    () => this.cart.subtotal() * (DISCOUNT_CODES[this.appliedCode()] ?? 0),
  );
  protected readonly total = computed(() => this.cart.total() - this.discount());

  /** Priporočila: izdelki, ki še niso v košarici. */
  protected readonly recommended = computed(() =>
    PRODUCTS.filter((p) => !this.cart.has(p.id)).slice(0, 3),
  );

  protected applyCode(input: HTMLInputElement): void {
    const code = input.value.trim().toUpperCase();
    if (DISCOUNT_CODES[code]) {
      this.appliedCode.set(code);
      this.snackBar.open(`Koda ${code} je uporabljena.`, 'OK', { duration: 2500 });
    } else {
      this.appliedCode.set('');
      this.snackBar.open('Koda za popust ni veljavna.', 'OK', { duration: 2500 });
    }
  }

  protected clear(): void {
    this.cart.clear();
    this.appliedCode.set('');
  }

  protected checkout(): void {
    // Zaključek nakupa bo zahteval prijavo in POST /api/orders (nadaljnji razvoj).
    this.snackBar.open('Za zaključek nakupa se prijavi.', 'OK', { duration: 3000 });
    this.router.navigate(['/prijava']);
  }
}
