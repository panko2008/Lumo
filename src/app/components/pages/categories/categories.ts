import { Component } from '@angular/core';
import { CATEGORIES } from '../../../data/mock-data';
import { PageHeader } from '../../shared/page-header/page-header';
import { CategoryCard } from '../../shared/category-card/category-card';

@Component({
  selector: 'app-categories',
  imports: [PageHeader, CategoryCard],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  protected readonly categories = CATEGORIES;
}
