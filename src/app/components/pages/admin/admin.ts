import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBoxesStacked,
  faReceipt,
  faUsers,
  faEuroSign,
  faPen,
  faTrashCan,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';
import { CATEGORIES, ORDERS, PRODUCTS, USERS } from '../../../data/mock-data';
import { PageHeader } from '../../shared/page-header/page-header';
import { StatCard } from '../../shared/stat-card/stat-card';

/**
 * Administracija (vloga: admin).
 * Upravljanje izdelkov, naročil in uporabnikov – za zdaj samo prikaz.
 * V nadaljnjem razvoju: adminGuard + CRUD klici na /api/products, /api/orders, /api/users.
 */
@Component({
  selector: 'app-admin',
  imports: [
    CurrencyPipe,
    DatePipe,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatTooltipModule,
    FaIconComponent,
    PageHeader,
    StatCard,
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  protected readonly faBoxesStacked = faBoxesStacked;
  protected readonly faReceipt = faReceipt;
  protected readonly faUsers = faUsers;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faPen = faPen;
  protected readonly faTrashCan = faTrashCan;
  protected readonly faPlus = faPlus;

  protected readonly products = PRODUCTS;
  protected readonly orders = ORDERS;
  protected readonly users = USERS;

  protected readonly productColumns = ['id', 'name', 'category', 'price', 'stock', 'actions'];
  protected readonly orderColumns = ['id', 'user', 'date', 'total', 'status'];
  protected readonly userColumns = ['id', 'name', 'email', 'role', 'actions'];

  protected readonly revenue = ORDERS.reduce((s, o) => s + o.total, 0);

  protected categoryName(slug: string): string {
    return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
  }

  protected userName(id: number): string {
    return USERS.find((u) => u.id === id)?.name ?? '';
  }
}
