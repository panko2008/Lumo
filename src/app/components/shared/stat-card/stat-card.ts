import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/** Kartica s številko (statistika). Uporabljena na straneh Moj račun in Administracija. */
@Component({
  selector: 'app-stat-card',
  imports: [FaIconComponent],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly icon = input.required<IconDefinition>();
}
