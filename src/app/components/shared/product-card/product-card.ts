import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons';
import { Product } from '../../../models/models';
import { CartService } from '../../../services/cart.service';

/**
 * Kartica izdelka – uporabljena na domači strani, v trgovini,
 * na strani izdelka (podobni izdelki) in v košarici (priporočila).
 * layout = 'horizontal' (kot v osnutku domače strani) ali 'vertical' (mreža v trgovini).
 */
@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, RouterLink, MatCardModule, MatButtonModule, FaIconComponent],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  private readonly cart = inject(CartService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly product = input.required<Product>();
  readonly layout = input<'horizontal' | 'vertical'>('vertical');

  protected readonly faCartPlus = faCartPlus;

  protected addToCart(): void {
    this.cart.add(this.product());
    this.snackBar
      .open(`${this.product().name} je v košarici.`, 'Košarica', { duration: 3000 })
      .onAction()
      .subscribe(() => this.router.navigate(['/kosarica']));
  }
}
