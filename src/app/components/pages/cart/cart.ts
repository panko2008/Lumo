import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faLock, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { CART_ITEMS, PRODUCTS, findProduct } from '../../../data/mock-data';
import { Product } from '../../../models/models';
import { PageHeader } from '../../shared/page-header/page-header';
import { CartItem } from '../../shared/cart-item/cart-item';
import { ProductCard } from '../../shared/product-card/product-card';
import { SectionTitle } from '../../shared/section-title/section-title';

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
  protected readonly faLock = faLock;
  protected readonly faArrowLeft = faArrowLeft;

  protected readonly items = CART_ITEMS.map((item) => ({
    product: findProduct(item.productId) as Product,
    quantity: item.quantity,
  }));

  protected readonly subtotal = this.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  protected readonly shipping = this.subtotal >= 40 ? 0 : 3.9;
  protected readonly total = this.subtotal + this.shipping;

  protected readonly recommended = PRODUCTS.filter((p) => [2, 6, 11].includes(p.id));
}
