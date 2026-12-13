import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

/**
 * Okvir za obrazce prijave in registracije (logotip, ikona, naslov, vsebina prek <ng-content>).
 * Uporabljen na straneh Prijava in Registracija.
 */
@Component({
  selector: 'app-auth-card',
  imports: [MatCardModule, FaIconComponent],
  templateUrl: './auth-card.html',
  styleUrl: './auth-card.css',
})
export class AuthCard {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly icon = input.required<IconDefinition>();
}
