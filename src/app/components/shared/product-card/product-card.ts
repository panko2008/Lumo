import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons';
import { Product } from '../../../models/models';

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
  readonly product = input.required<Product>();
  readonly layout = input<'horizontal' | 'vertical'>('vertical');

  protected readonly faCartPlus = faCartPlus;
}
