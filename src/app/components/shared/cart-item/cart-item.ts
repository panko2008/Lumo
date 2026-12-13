import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { Product } from '../../../models/models';
import { CartService } from '../../../services/cart.service';
import { QuantitySelector } from '../quantity-selector/quantity-selector';

/** Ena postavka v košarici (slika, ime, cena, količina, odstrani). */
@Component({
  selector: 'app-cart-item',
  imports: [CurrencyPipe, RouterLink, MatButtonModule, MatTooltipModule, FaIconComponent, QuantitySelector],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.css',
})
export class CartItem {
  private readonly cart = inject(CartService);

  readonly product = input.required<Product>();
  readonly quantity = input(1);

  protected readonly faTrashCan = faTrashCan;
  protected readonly lineTotal = computed(() => this.product().price * this.quantity());

  protected changeQuantity(quantity: number): void {
    this.cart.setQuantity(this.product().id, quantity);
  }

  protected remove(): void {
    this.cart.remove(this.product().id);
  }
}
