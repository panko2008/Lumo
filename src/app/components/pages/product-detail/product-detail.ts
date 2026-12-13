import { Component, computed, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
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
  /** Parameter poti /izdelek/:id */
  readonly id = input<string>();

  protected readonly faCartPlus = faCartPlus;
  protected readonly faHeart = faHeart;
  protected readonly faTruckFast = faTruckFast;
  protected readonly faCircleCheck = faCircleCheck;
  protected readonly faTriangleExclamation = faTriangleExclamation;

  protected readonly product = computed(() => findProduct(Number(this.id())));
  protected readonly category = computed(() => findCategory(this.product()?.category ?? ''));

  protected readonly related = computed(() => {
    const current = this.product();
    return current
      ? PRODUCTS.filter((p) => p.category === current.category && p.id !== current.id).slice(0, 3)
      : [];
  });
}
