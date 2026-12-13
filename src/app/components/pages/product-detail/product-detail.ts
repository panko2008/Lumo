import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCartPlus,
  faHeart,
  faTruckFast,
  faCircleCheck,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import { PRODUCTS, findCategory, findProduct } from '../../../data/mock-data';
import { CartService } from '../../../services/cart.service';
import { PageHeader } from '../../shared/page-header/page-header';
import { ProductCard } from '../../shared/product-card/product-card';
import { QuantitySelector } from '../../shared/quantity-selector/quantity-selector';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-product-detail',
  imports: [
    CurrencyPipe,
    RouterLink,
    MatButtonModule,
    MatTabsModule,
    MatChipsModule,
    FaIconComponent,
    PageHeader,
    ProductCard,
    QuantitySelector,
    SectionTitle,
  ],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private readonly cart = inject(CartService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  /** Parameter poti /izdelek/:id */
  readonly id = input<string>();

  protected readonly faCartPlus = faCartPlus;
  protected readonly faHeart = faHeart;
  protected readonly faTruckFast = faTruckFast;
  protected readonly faCircleCheck = faCircleCheck;
  protected readonly faTriangleExclamation = faTriangleExclamation;

  protected readonly product = computed(() => findProduct(Number(this.id())));
  protected readonly category = computed(() => findCategory(this.product()?.category ?? ''));

  /** Izbrana količina – ob menjavi izdelka se ponastavi na 1. */
  protected readonly quantity = linkedSignal({ source: this.id, computation: () => 1 });

  protected addToCart(): void {
    const product = this.product();
    if (!product) return;
    this.cart.add(product, this.quantity());
    this.snackBar
      .open(`${product.name} (${this.quantity()} kos) je v košarici.`, 'Košarica', { duration: 3000 })
      .onAction()
      .subscribe(() => this.router.navigate(['/kosarica']));
  }

  protected save(): void {
    this.snackBar.open('Seznam želja bo na voljo po prijavi (nadaljnji razvoj).', 'OK', {
      duration: 3000,
    });
  }

  protected readonly related = computed(() => {
    const current = this.product();
    return current
      ? PRODUCTS.filter((p) => p.category === current.category && p.id !== current.id).slice(0, 3)
      : [];
  });
}
