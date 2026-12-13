import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faClock,
  faPaperPlane,
} from '@fortawesome/free-solid-svg-icons';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-contact',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FaIconComponent, PageHeader],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly faPaperPlane = faPaperPlane;

  protected readonly contacts = [
    { icon: faEnvelope, label: 'E-pošta', value: 'info@lumo.si' },
    { icon: faPhone, label: 'Telefon', value: '+386 1 234 56 78' },
    { icon: faLocationDot, label: 'Naslov', value: 'Trubarjeva 1, 1000 Ljubljana' },
    { icon: faClock, label: 'Delovni čas', value: 'pon–pet, 8.00–16.00' },
  ];
}
