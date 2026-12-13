import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCartShopping,
  faUser,
  faBars,
  faRightToBracket,
  faUserPlus,
  faScrewdriverWrench,
  faRightFromBracket,
  faBoxOpen,
} from '@fortawesome/free-solid-svg-icons';
import { CART_ITEMS } from '../../../data/mock-data';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule,
    FaIconComponent,
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // Font Awesome ikone (uvožene v TypeScript)
  protected readonly faCartShopping = faCartShopping;
  protected readonly faUser = faUser;
  protected readonly faBars = faBars;
  protected readonly faRightToBracket = faRightToBracket;
  protected readonly faUserPlus = faUserPlus;
  protected readonly faScrewdriverWrench = faScrewdriverWrench;
  protected readonly faRightFromBracket = faRightFromBracket;
  protected readonly faBoxOpen = faBoxOpen;

  protected readonly navLinks = [
    { path: '/', label: 'Domov', exact: true },
    { path: '/trgovina', label: 'Trgovina', exact: false },
    { path: '/kategorije', label: 'Kategorije', exact: false },
    { path: '/o-nas', label: 'O nas', exact: false },
    { path: '/kontakt', label: 'Kontakt', exact: false },
  ];

  // Število izdelkov v košarici (za zdaj statično)
  protected readonly cartCount = CART_ITEMS.reduce((sum, item) => sum + item.quantity, 0);
}
