import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { AuthCard } from '../../shared/auth-card/auth-card';

/**
 * Registracija – zaenkrat samo vizualni obrazec.
 * Načrt: POST /api/auth/register (geslo shranjeno kot bcrypt hash, privzeta vloga "user").
 */
@Component({
  selector: 'app-register',
  imports: [RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule, MatCheckboxModule, AuthCard],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected readonly faUserPlus = faUserPlus;
}
