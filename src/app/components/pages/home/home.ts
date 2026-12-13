import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
  faTruckFast,
  faRotateLeft,
  faShieldHalved,
  faHeadset,
} from '@fortawesome/free-solid-svg-icons';
import { CATEGORIES, FEATURED_PRODUCT_IDS, PRODUCTS } from '../../../data/mock-data';
import { SectionTitle } from '../../shared/section-title/section-title';
import { CategoryCard } from '../../shared/category-card/category-card';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatButtonModule, FaIconComponent, SectionTitle, CategoryCard, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly faArrowRight = faArrowRight;

  protected readonly categories = CATEGORIES;
  protected readonly featured = PRODUCTS.filter((p) => FEATURED_PRODUCT_IDS.includes(p.id));

  protected readonly benefits = [
    { icon: faTruckFast, title: 'Hitra dostava', text: 'Pošiljanje v 1–2 delovnih dneh' },
    { icon: faRotateLeft, title: 'Vračilo v 30 dneh', text: 'Brez skrbi in brez vprašanj' },
    { icon: faShieldHalved, title: 'Varen nakup', text: 'Zaščiteno plačevanje' },
    { icon: faHeadset, title: 'Podpora', text: 'Pomagamo vsak delovni dan' },
  ];
}
