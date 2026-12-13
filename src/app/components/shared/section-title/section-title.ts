import { Component, input } from '@angular/core';

/**
 * Naslov razdelka (npr. "Priljubljene kategorije").
 * Desno lahko prek <ng-content> vstavimo poljuben element (npr. povezavo).
 */
@Component({
  selector: 'app-section-title',
  imports: [],
  templateUrl: './section-title.html',
  styleUrl: './section-title.css',
})
export class SectionTitle {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
