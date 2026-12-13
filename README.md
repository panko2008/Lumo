# LUMO – spletna trgovina

> **Ustvari prostor po svoje.** Moderni dodatki za tvojo sobo, delovni prostor in gaming kotiček.

LUMO je spletna trgovina z modernimi dodatki za sobo, delovni prostor in gaming kotiček. Ta repozitorij vsebuje **čelni del (frontend)** aplikacije, izdelan v Angularju z Angular Material in Font Awesome. Zaledni del (Node.js), podatkovna baza in prava avtentikacija so načrtovani in opisani spodaj, a še niso implementirani.

---

## Kazalo

1. [Problem in ciljna skupina](#1-problem-in-ciljna-skupina)
2. [Načrtovane funkcionalnosti](#2-načrtovane-funkcionalnosti)
3. [Uporabniške vloge in pravice](#3-uporabniške-vloge-in-pravice)
4. [Podatkovni model](#4-podatkovni-model)
5. [Zasloni in navigacija](#5-zasloni-in-navigacija)
6. [Angular komponente](#6-angular-komponente)
7. [Tehnologije in knjižnice](#7-tehnologije-in-knjižnice)
8. [Namestitev in zagon](#8-namestitev-in-zagon)
9. [Struktura projekta](#9-struktura-projekta)
10. [Dnevnik napredka](#10-dnevnik-napredka)
11. [Neimplementirano in nadaljnji razvoj](#11-neimplementirano-in-nadaljnji-razvoj)

---

## 1. Problem in ciljna skupina

**Problem:** dodatke za urejanje sobe, delovne mize in gaming kotička je treba danes iskati po različnih trgovinah. Ponudba je razpršena, izdelki se slogovno ne ujemajo, kupec pa težko dobi pregled nad tem, kaj potrebuje.

**Rešitev:** LUMO na enem mestu ponuja izbrane, slogovno usklajene izdelke v štirih jasnih kategorijah. Iskanje in filtriranje sta preprosta, nakup pa hiter.

**Ciljna skupina:**

- dijaki, študenti in mladi (15–30 let), ki urejajo svojo sobo ali delovni prostor,
- gamerji in ustvarjalci vsebin, ki želijo urejen in osvetljen »setup«,
- ljudje, ki delajo od doma in potrebujejo urejeno delovno mizo.

**Kategorije izdelkov:**

| Kategorija | Primeri izdelkov |
|---|---|
| Razsvetljava | RGB namizna lučka, RGB LED trak, nočne lučke, luči za sobo |
| Desk setup | podloge za mizo, stojalo za slušalke, stojalo za telefon, organizator kablov |
| Dekoracija | umetne rože, dekoracije, stenske slike, ure |
| Gaming dodatki | stojalo za kontroler, RGB podloga, stojalo za slušalke |

---

## 2. Načrtovane funkcionalnosti

### Vsebinske funkcionalnosti (značilne za trgovino)

| # | Funkcionalnost | Stanje čelnega dela |
|---|---|---|
| 1 | **Katalog izdelkov** – pregled vseh izdelkov v mreži | ✅ izdelano (statični podatki) |
| 2 | **Iskanje, filtriranje po kategoriji in razvrščanje** (cena, ime) | ✅ izdelano (filtriranje v brskalniku) |
| 3 | **Podrobnosti izdelka** – opis, specifikacije, zaloga, podobni izdelki | ✅ izdelano |
| 4 | **Košarica** – dodajanje, spreminjanje količin, odstranjevanje, praznjenje, koda za popust (`LUMO10`, `LUMO20`), sproten izračun dostave in skupnega zneska | ✅ deluje (`CartService`, shranjeno v `localStorage`) |
| 5 | **Zaključek nakupa in naročila** – oddaja naročila, pregled preteklih naročil | 🟡 prikaz zgodovine naročil, oddaja še ni izvedena |
| 6 | **Administracija** – upravljanje izdelkov, naročil in uporabnikov | 🟡 prikaz tabel, brez urejanja |

### Avtentikacija

- **Registracija** (ime, e-pošta, geslo, potrditev gesla, strinjanje s pogoji) – obrazec izdelan
- **Prijava** (e-pošta, geslo, »zapomni si me«) – obrazec izdelan
- **Odjava** – gumb v meniju uporabnika (onemogočen, dokler ni zalednega dela)

### Informacijske vsebine

- **O nas** – predstavitev podjetja, vrednote, pogosta vprašanja
- **Dostava in vračila, pogoji poslovanja** – razdelek na strani O nas
- **Kontakt** – kontaktni obrazec, e-pošta, telefon, naslov, delovni čas
- **Noga strani** – povezave na kategorije, informacije in družbena omrežja

### Uporabniški vmesnik

- enotna barvna shema (vijolična `#6C47FF`), tipografija in zaobljeni elementi
- logična navigacija: glavni meni, meni uporabnika, drobtinice na podstraneh
- odziven prikaz: na zaslonih ožjih od 900 px se navigacija skrije v meni (☰), mreže se preuredijo v en ali dva stolpca

---

## 3. Uporabniške vloge in pravice

| Pravica | Gost | Uporabnik | Administrator |
|---|:---:|:---:|:---:|
| Pregled izdelkov, kategorij, iskanje | ✅ | ✅ | ✅ |
| Informacijske strani (O nas, Kontakt) | ✅ | ✅ | ✅ |
| Dodajanje v košarico | ✅ | ✅ | ✅ |
| Registracija / prijava | ✅ | – | – |
| Zaključek nakupa (oddaja naročila) | – | ✅ | ✅ |
| Moj račun: pregled lastnih naročil, urejanje podatkov | – | ✅ | ✅ |
| Dodajanje, urejanje in brisanje izdelkov | – | – | ✅ |
| Pregled vseh naročil in spreminjanje statusa | – | – | ✅ |
| Pregled uporabnikov in spreminjanje vlog | – | – | ✅ |

Vloga je shranjena v stolpcu `users.role` (`user` ali `admin`). Gost je neprijavljen obiskovalec.

**Načrt zaščite:**

- Angular: `authGuard` za `/racun`, `adminGuard` za `/admin`. Elementi menija se prikažejo glede na vlogo.
- Node.js: JWT žeton v glavi `Authorization`, middleware `requireAuth` in `requireRole('admin')` na vseh zaščitenih API klicih.

---

## 4. Podatkovni model

![ER model](docs/er-model.png)

| Tabela | Stolpci | Opis |
|---|---|---|
| `USERS` | `id` PK, `name`, `email` UNIQUE, `password` (bcrypt hash), `role` ENUM(`user`,`admin`) | uporabniki trgovine |
| `PRODUCTS` | `id` PK, `name`, `description`, `price` DECIMAL, `category`, `image`, `stock` INT | izdelki v ponudbi |
| `ORDERS` | `id` PK, `user_id` FK → USERS, `order_date` DATETIME, `total` DECIMAL, `status` | naročila |
| `ORDER_ITEMS` | `id` PK, `order_id` FK → ORDERS, `product_id` FK → PRODUCTS, `quantity`, `unit_price` | postavke naročila |

**Povezave:**

- `USERS 1 : N ORDERS` – en uporabnik ima lahko več naročil.
- `ORDERS 1 : N ORDER_ITEMS` – naročilo ima več postavk.
- `PRODUCTS 1 : N ORDER_ITEMS` – izdelek se lahko pojavi v več postavkah.
- `ORDER_ITEMS` je vmesna tabela za razmerje **M : N** med naročili in izdelki. Stolpec `unit_price` hrani ceno ob nakupu, zato poznejša sprememba cene ne spremeni starih naročil.

**Možna razširitev:** samostojna tabela `CATEGORIES` (`id`, `slug`, `name`, `description`), na katero se sklicuje `products.category_id`.

V čelnem delu ta model zrcalijo TypeScript vmesniki v `src/app/models/models.ts`, testni podatki pa so v `src/app/data/mock-data.ts`.

---

## 5. Zasloni in navigacija

| Pot | Zaslon | Opis |
|---|---|---|
| `/` | Domov | uvodni pas, prednosti, priljubljene kategorije, izbrani izdelki |
| `/trgovina` | Trgovina | filtri po kategorijah, iskanje, razvrščanje, mreža izdelkov (`?kategorija=gaming`) |
| `/kategorije` | Kategorije | velike kartice kategorij s številom izdelkov |
| `/izdelek/:id` | Podrobnosti izdelka | slika, cena, zaloga, količina, zavihki z opisom, podobni izdelki |
| `/kosarica` | Košarica | postavke, povzetek, koda za popust, priporočeni izdelki |
| `/o-nas` | O nas | predstavitev, vrednote, pogosta vprašanja (dostava, vračila, pogoji) |
| `/kontakt` | Kontakt | kontaktni obrazec in podatki |
| `/prijava` | Prijava | obrazec za prijavo |
| `/registracija` | Registracija | obrazec za registracijo |
| `/racun` | Moj račun | statistika, moja naročila, osebni podatki *(vloga uporabnik)* |
| `/admin` | Administracija | statistika, tabele izdelkov, naročil, uporabnikov *(vloga admin)* |
| `**` | 404 | stran ne obstaja |

**Osnutki zaslonov:** [docs/osnutki-zaslonov.pdf](docs/osnutki-zaslonov.pdf). Izhodiščni osnutek domače strani je v `docs/osnutek-domov.png`.
**Posnetki končnega vmesnika:** mapa [docs/posnetki](docs/posnetki) (računalnik in mobilni prikaz).

---

## 6. Angular komponente

Projekt vsebuje **22 lastnih komponent**, vse ustvarjene z Angular CLI (`ng generate component`).

### Hierarhija

```
App (app-root)
├── Header (app-header)                    – logotip, navigacija, meni uporabnika, košarica
├── <router-outlet>
│   ├── Home ─────────── SectionTitle, CategoryCard ×4, ProductCard ×3
│   ├── Shop ─────────── PageHeader, ProductCard ×N
│   ├── Categories ───── PageHeader, CategoryCard ×4 (variant="large")
│   ├── ProductDetail ── PageHeader, QuantitySelector, SectionTitle, ProductCard ×N
│   ├── Cart ─────────── PageHeader, CartItem ×N (→ QuantitySelector), SectionTitle, ProductCard ×3
│   ├── About ────────── PageHeader, SectionTitle ×2
│   ├── Contact ──────── PageHeader
│   ├── Login ────────── AuthCard
│   ├── Register ─────── AuthCard
│   ├── Account ──────── PageHeader, StatCard ×3
│   ├── Admin ────────── PageHeader, StatCard ×4
│   └── NotFound
└── Footer (app-footer)                    – kategorije, informacije, kontakt, družbena omrežja
```

### Postavitev (`components/layout`)

| Komponenta | Selektor | Opis |
|---|---|---|
| Header | `app-header` | Material toolbar z navigacijo (`routerLinkActive`), menijem računa (`mat-menu`), gumbom košarice z značko (`matBadge`) in mobilnim menijem |
| Footer | `app-footer` | noga s kategorijami, informacijskimi povezavami, kontaktom in ikonami družbenih omrežij |

### Večkratno uporabne komponente (`components/shared`)

| Komponenta | Selektor | Vhodi (`input()`) | Uporabljena v |
|---|---|---|---|
| ProductCard | `app-product-card` | `product`, `layout` (`horizontal`/`vertical`) | Domov, Trgovina, Izdelek, Košarica |
| CategoryCard | `app-category-card` | `category`, `variant` (`compact`/`large`) | Domov, Kategorije |
| PageHeader | `app-page-header` | `title`, `subtitle`, `breadcrumb` | 9 podstrani |
| SectionTitle | `app-section-title` | `title`, `subtitle` + `<ng-content>` | Domov, Izdelek, Košarica, O nas |
| QuantitySelector | `app-quantity-selector` | `value`, `max` | Izdelek, CartItem |
| CartItem | `app-cart-item` | `product`, `quantity` | Košarica |
| AuthCard | `app-auth-card` | `title`, `subtitle`, `icon` + `<ng-content>` | Prijava, Registracija |
| StatCard | `app-stat-card` | `label`, `value`, `icon` | Moj račun, Administracija |

### Strani (`components/pages`)

`Home`, `Shop`, `Categories`, `ProductDetail`, `Cart`, `About`, `Contact`, `Login`, `Register`, `Account`, `Admin`, `NotFound`. Vsaka je opisana v razdelku 5.

### Uporabljene Angular Material komponente

| Material komponenta | Kje |
|---|---|
| `mat-toolbar` | glava |
| `mat-button`, `mat-flat-button`, `mat-stroked-button`, `mat-icon-button` | povsod |
| `mat-card` | ProductCard, AuthCard |
| `mat-form-field` + `matInput` | iskanje, prijava, registracija, kontakt, košarica, moj račun |
| `mat-select` | razvrščanje v trgovini, zadeva v kontaktnem obrazcu |
| `mat-menu` | meni uporabnika in mobilna navigacija |
| `matBadge` | število izdelkov v košarici |
| `mat-tab-group` | podrobnosti izdelka, moj račun, administracija |
| `mat-table` | administracija |
| `mat-chip` | kategorija izdelka, status naročila |
| `mat-checkbox` | prijava, registracija |
| `mat-expansion-panel` | pogosta vprašanja (O nas) |
| `matTooltip`, `mat-divider` | košarica, administracija, meni |
| `MatSnackBar` | obvestila ob dodajanju v košarico, kodi za popust |

### Font Awesome ikone

Ikone so uvožene v TypeScript datoteki vsake komponente in prikazane s komponento `<fa-icon>`. CDN in oznake `<i class="fa">` niso uporabljeni.

```ts
// header.ts
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';

@Component({ imports: [FaIconComponent], ... })
export class Header {
  protected readonly faCartShopping = faCartShopping;
}
```

```html
<!-- header.html -->
<fa-icon [icon]="faCartShopping" />
```

Uporabljenih je več kot 40 različnih ikon, na primer: `faCartShopping`, `faCartPlus`, `faUser`, `faRightToBracket`, `faUserPlus`, `faMagnifyingGlass`, `faFilter`, `faTrashCan`, `faPen`, `faPlus`, `faMinus`, `faTruckFast`, `faLightbulb`, `faGamepad`, `faHeadphones`, `faEnvelope`, `faPhone` ter ikone blagovnih znamk `faInstagram`, `faTiktok` in `faFacebook`.

---

## 7. Tehnologije in knjižnice

| Tehnologija | Različica | Namen |
|---|---|---|
| Angular | 22 | ogrodje čelnega dela (samostojne komponente, signali, `input()`, `@if`/`@for`) |
| Angular Material + CDK | 22 | komponente uporabniškega vmesnika, tema M3 (vijolična paleta) |
| Font Awesome (`@fortawesome/angular-fontawesome` 5, `free-solid`, `free-brands`) | 7 | ikone |
| TypeScript | 6 | jezik |
| HTML, CSS / SCSS | – | predloge in oblikovanje |

**Načrtovano za zaledni del:** Node.js + Express, MySQL/MariaDB, JWT, bcrypt.

---

## 8. Namestitev in zagon

**Predpogoji:** [Node.js](https://nodejs.org/) 22 ali novejši in npm.

```bash
# 1. kloniraj repozitorij in se premakni v mapo projekta
git clone <URL-repozitorija>
cd lumo

# 2. namesti odvisnosti
npm install

# 3. zaženi razvojni strežnik
npm start
```

Aplikacija je dostopna na **http://localhost:4200/**.

```bash
# produkcijska prevedba (rezultat v dist/lumo)
npm run build
```

---

## 9. Struktura projekta

```
lumo/
├── docs/                       # ER model, osnutki zaslonov, posnetki vmesnika
├── public/                     # statične datoteke (favicon)
├── src/
│   ├── index.html
│   ├── main.ts                 # zagon + slovenski zapis cen (LOCALE_ID 'sl')
│   ├── styles.scss             # Material tema, barvna shema LUMO, skupni razredi
│   └── app/
│       ├── app.ts / app.html   # korenska komponenta (glava, router-outlet, noga)
│       ├── app.routes.ts       # poti
│       ├── app.config.ts       # router (component input binding, scroll)
│       ├── models/models.ts    # vmesniki Product, Category, User, Order, OrderItem
│       ├── data/mock-data.ts   # statični testni podatki
│       ├── services/           # CartService (košarica s signali + localStorage)
│       └── components/
│           ├── layout/         # header, footer
│           ├── shared/         # večkratno uporabne komponente
│           └── pages/          # strani aplikacije
├── angular.json
├── package.json
└── README.md
```

---

## 10. Dnevnik napredka

> Za vsak teden: kaj je bilo načrtovano, kaj je bilo izdelano, kakšne so bile težave in kaj sledi. Naloge so vodene v orodju *[vpiši: Trello / GitHub Projects / MS Planner – povezava]*.

### 1. teden – Načrtovanje projekta *(datum: …)*
- **Načrtovano:** ideja, namen, ciljna skupina, funkcionalnosti, vloge, podatkovni model, osnutki, seznam komponent, orodje za naloge, začetni projekt.
- **Izdelano:** izbrana ideja LUMO in kategorije izdelkov, osnutek domače strani, ER model (USERS, PRODUCTS, ORDERS, ORDER_ITEMS), seznam komponent, Angular projekt (`ng new lumo`) in README.
- **Težave:** …
- **Naslednji korak:** ustvarjanje komponent in osnovne postavitve.

### 2. teden – Osnovna struktura s komponentami *(datum: …)*
- **Načrtovano:** komponente z Angular CLI, glava, navigacija, noga, osnovni prikazi.
- **Izdelano:** komponente `Header`, `Footer` in strani, vključene prek selektorjev, poti v `app.routes.ts`, organizacija map `layout/`, `shared/`, `pages/`.
- **Težave:** …
- **Naslednji korak:** razširitev zaslonov in obrazci.

### 3. teden – Razširitev uporabniškega vmesnika *(datum: …)*
- **Načrtovano:** obrazci, statični prikazi seznamov in kartic, barvna shema, odzivnost.
- **Izdelano:** obrazci za prijavo, registracijo in kontakt, mreža izdelkov, podrobnosti izdelka, košarica, enotna barvna shema in tipografija, preverjanje na mobilnem zaslonu.
- **Težave:** …
- **Naslednji korak:** odprava podvajanja in skupne komponente.

### 4. teden – Dodelava komponent *(datum: …)*
- **Načrtovano:** odprava podvajanja HTML/CSS, skupne komponente, vizualna hierarhija.
- **Izdelano:** večkratno uporabne komponente `ProductCard`, `CategoryCard`, `PageHeader`, `SectionTitle`, `QuantitySelector`, `CartItem`, `AuthCard` in `StatCard` z vhodi `input()`, strani Moj račun in Administracija, skupni slogi v `styles.scss`.
- **Težave:** …
- **Naslednji korak:** Angular Material in Font Awesome.

### 5. teden – Angular Material in Font Awesome *(datum: …)*
- **Načrtovano:** vsaj 4 vrste Material komponent in vsaj 5 Font Awesome ikon prek TypeScripta.
- **Izdelano:** tema M3 z vijolično paleto ter toolbar, button, card, form-field, select, menu, badge, tabs, table, chips, checkbox, expansion panel in tooltip. Font Awesome je vključen prek `@fortawesome/angular-fontawesome`: ikone so uvožene v `.ts` in prikazane z `<fa-icon>`.
- **Težave:** …
- **Naslednji korak:** testiranje in oddaja.

### 6. teden – Zaključek in oddaja *(datum: …)*
- **Načrtovano:** prevedba brez napak, preverjanje prikazov, README, posodobitev nalog, predstavitev.
- **Izdelano:** `ng build` se izvede brez napak, preverjeni so vsi zasloni na računalniku (1440 px) in telefonu (390 px), dodani so posnetki zaslona v `docs/posnetki`, dopolnjen je README.
- **Težave:** …
- **Naslednji korak:** razvoj zalednega dela (glej razdelek 11).

---

## 11. Neimplementirano in nadaljnji razvoj

V tej fazi **niso** izvedeni zaledni del, podatkovna baza, REST API, prava prijava in registracija, prava avtorizacija in oddaja naročil. Podatki o izdelkih so statični (`mock-data.ts`), obrazci (prijava, registracija, kontakt) pa so vizualni osnutki. Košarica že deluje v brskalniku: `CartService` hrani postavke v signalu in v `localStorage`.

### Načrt nadaljnjega razvoja

1. **Storitve v Angularju:** `CartService` je že izdelan. Sledijo `ProductService`, `AuthService` (stanje prijave, vloga, JWT) in `OrderService`. Podatki iz `mock-data.ts` se zamenjajo s klici `HttpClient`, košarica pa se ob prijavi sinhronizira s strežnikom.
2. **Reaktivni obrazci** (`ReactiveFormsModule`) z validacijo: obvezna polja, oblika e-pošte, dolžina gesla, ujemanje gesel.
3. **Zaledni del – Node.js + Express:**

   | Metoda | Pot | Dostop |
   |---|---|---|
   | POST | `/api/auth/register` | javno |
   | POST | `/api/auth/login` | javno – vrne JWT |
   | GET | `/api/products?category=&q=&sort=` | javno |
   | GET | `/api/products/:id` | javno |
   | POST / PUT / DELETE | `/api/products/:id` | admin |
   | POST | `/api/orders` | uporabnik |
   | GET | `/api/orders/me` | uporabnik |
   | GET | `/api/orders` | admin |
   | PATCH | `/api/orders/:id/status` | admin |
   | GET / PATCH | `/api/users`, `/api/users/:id/role` | admin |
   | POST | `/api/contact` | javno |

4. **Podatkovna baza** MySQL/MariaDB po ER modelu iz razdelka 4. Gesla se shranjujejo kot bcrypt hash.
5. **Avtorizacija:** `authGuard` in `adminGuard` v Angularju, HTTP interceptor za JWT ter middleware za preverjanje vloge na strežniku.
6. **Dodatno:** prave slike izdelkov (nalaganje v administraciji), paginacija, ocene izdelkov, seznam želja, potrditveni e-poštni sporočili ob registraciji in naročilu.
