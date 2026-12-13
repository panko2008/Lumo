import { Routes } from '@angular/router';
import { Home } from './components/pages/home/home';
import { Shop } from './components/pages/shop/shop';
import { Categories } from './components/pages/categories/categories';
import { ProductDetail } from './components/pages/product-detail/product-detail';
import { Cart } from './components/pages/cart/cart';
import { About } from './components/pages/about/about';
import { Contact } from './components/pages/contact/contact';
import { Login } from './components/pages/login/login';
import { Register } from './components/pages/register/register';
import { Account } from './components/pages/account/account';
import { Admin } from './components/pages/admin/admin';
import { NotFound } from './components/pages/not-found/not-found';

/*
 * Poti aplikacije.
 * Za /racun in /admin bosta v nadaljnjem razvoju dodana route guarda
 * (authGuard za prijavljene uporabnike, adminGuard za vlogo admin).
 */
export const routes: Routes = [
  { path: '', component: Home, title: 'LUMO – Domov' },
  { path: 'trgovina', component: Shop, title: 'LUMO – Trgovina' },
  { path: 'kategorije', component: Categories, title: 'LUMO – Kategorije' },
  { path: 'izdelek/:id', component: ProductDetail, title: 'LUMO – Izdelek' },
  { path: 'kosarica', component: Cart, title: 'LUMO – Košarica' },
  { path: 'o-nas', component: About, title: 'LUMO – O nas' },
  { path: 'kontakt', component: Contact, title: 'LUMO – Kontakt' },
  { path: 'prijava', component: Login, title: 'LUMO – Prijava' },
  { path: 'registracija', component: Register, title: 'LUMO – Registracija' },
  { path: 'racun', component: Account, title: 'LUMO – Moj račun' },
  { path: 'admin', component: Admin, title: 'LUMO – Administracija' },
  { path: '**', component: NotFound, title: 'LUMO – Stran ne obstaja' },
];
