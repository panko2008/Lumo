import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass, faFilter, faBoxOpen } from '@fortawesome/free-solid-svg-icons';
import { CATEGORIES, PRODUCTS, findCategory } from '../../../data/mock-data';
import { PageHeader } from '../../shared/page-header/page-header';
import { ProductCard } from '../../shared/product-card/product-card';

type SortOption = 'priporoceno' | 'cena-narascajoce' | 'cena-padajoce' | 'ime';

@Component({
  selector: 'app-shop',
  imports: [
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    FaIconComponent,
    PageHeader,
    ProductCard,
  ],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop {
  /** Query parameter ?kategorija=... (withComponentInputBinding) */
  readonly kategorija = input<string>();

  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faFilter = faFilter;
  protected readonly faBoxOpen = faBoxOpen;

  protected readonly categories = CATEGORIES;
  protected readonly totalCount = PRODUCTS.length;
  protected readonly search = signal('');
  protected readonly sort = signal<SortOption>('priporoceno');

  protected readonly activeCategory = computed(() => findCategory(this.kategorija() ?? ''));

  /*
   * Filtriranje poteka na statičnih podatkih v brskalniku.
   * V nadaljnjem razvoju bo to zamenjal klic REST API-ja: GET /api/products?category=&q=&sort=
   */
  protected readonly products = computed(() => {
    const term = this.search().trim().toLowerCase();
    const category = this.activeCategory()?.slug;

    const list = PRODUCTS.filter(
      (p) => (!category || p.category === category) && (!term || p.name.toLowerCase().includes(term)),
    );

    switch (this.sort()) {
      case 'cena-narascajoce':
        return [...list].sort((a, b) => a.price - b.price);
      case 'cena-padajoce':
        return [...list].sort((a, b) => b.price - a.price);
      case 'ime':
        return [...list].sort((a, b) => a.name.localeCompare(b.name, 'sl'));
      default:
        return list;
    }
  });

  protected countFor(slug: string): number {
    return PRODUCTS.filter((p) => p.category === slug).length;
  }

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }
}
