import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faRightToBracket, faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import { AuthCard } from '../../shared/auth-card/auth-card';

/**
 * Prijava – zaenkrat samo vizualni obrazec.
 * Načrt: POST /api/auth/login → JWT žeton, shranjen v AuthService.
 */
@Component({
  selector: 'app-login',
  imports: [
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    FaIconComponent,
    AuthCard,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  protected readonly faRightToBracket = faRightToBracket;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faLock = faLock;
}
