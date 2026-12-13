import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { faBagShopping, faEuroSign, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import { DEMO_USER, ORDERS, findProduct } from '../../../data/mock-data';
import { PageHeader } from '../../shared/page-header/page-header';
import { StatCard } from '../../shared/stat-card/stat-card';

/**
 * Moj račun (vloga: uporabnik).
 * V nadaljnjem razvoju bo dostopna samo prijavljenim (authGuard), podatki pa iz GET /api/orders/me.
 */
@Component({
  selector: 'app-account',
  imports: [
    CurrencyPipe,
    DatePipe,
    MatTabsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatChipsModule,
    PageHeader,
    StatCard,
  ],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  protected readonly faBagShopping = faBagShopping;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faTruckFast = faTruckFast;

  protected readonly user = DEMO_USER;
  protected readonly orders = ORDERS.filter((o) => o.userId === DEMO_USER.id);
  protected readonly spent = this.orders.reduce((s, o) => s + o.total, 0);

  protected productName(id: number): string {
    return findProduct(id)?.name ?? '';
  }
}
