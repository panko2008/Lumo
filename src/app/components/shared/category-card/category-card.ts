import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Category } from '../../../models/models';
import { PRODUCTS } from '../../../data/mock-data';

/**
 * Kartica kategorije.
 * variant = 'compact' (domača stran, kot v osnutku) ali 'large' (stran Kategorije).
 */
@Component({
  selector: 'app-category-card',
  imports: [RouterLink, FaIconComponent],
  templateUrl: './category-card.html',
  styleUrl: './category-card.css',
})
export class CategoryCard {
  readonly category = input.required<Category>();
  readonly variant = input<'compact' | 'large'>('compact');

  protected readonly faArrowRight = faArrowRight;

  protected readonly productCount = computed(
    () => PRODUCTS.filter((p) => p.category === this.category().slug).length,
  );
}
