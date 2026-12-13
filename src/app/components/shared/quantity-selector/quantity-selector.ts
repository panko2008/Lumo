import { Component, input, linkedSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';

/**
 * Izbirnik količine (– 1 +).
 * Uporabljen na strani izdelka in v vsaki postavki košarice.
 * Trenutno spreminja samo prikaz; povezava s košarico sledi v nadaljnjem razvoju.
 */
@Component({
  selector: 'app-quantity-selector',
  imports: [MatButtonModule, FaIconComponent],
  templateUrl: './quantity-selector.html',
  styleUrl: './quantity-selector.css',
})
export class QuantitySelector {
  readonly value = input(1);
  readonly max = input(99);

  protected readonly faMinus = faMinus;
  protected readonly faPlus = faPlus;

  protected readonly quantity = linkedSignal(() => this.value());

  protected decrease(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }

  protected increase(): void {
    this.quantity.update((q) => Math.min(this.max(), q + 1));
  }
}
