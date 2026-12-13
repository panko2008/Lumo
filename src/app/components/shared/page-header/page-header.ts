import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faChevronRight, faHouse } from '@fortawesome/free-solid-svg-icons';

/**
 * Glava podstrani z naslovom, podnaslovom in drobtinicami.
 * Uporabljena na vseh podstraneh (trgovina, kategorije, košarica, o nas, kontakt ...).
 */
@Component({
  selector: 'app-page-header',
  imports: [RouterLink, FaIconComponent],
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly breadcrumb = input<string>('');

  protected readonly faChevronRight = faChevronRight;
  protected readonly faHouse = faHouse;
}
