import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faWandMagicSparkles, faLeaf, faHandshake, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import { SectionTitle } from '../../shared/section-title/section-title';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-about',
  imports: [RouterLink, MatExpansionModule, MatButtonModule, FaIconComponent, PageHeader, SectionTitle],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly faTruckFast = faTruckFast;

  protected readonly values = [
    {
      icon: faWandMagicSparkles,
      title: 'Moderen dizajn',
      text: 'Izbiramo izdelke, ki so lepi, preprosti in se ujemajo med seboj.',
    },
    {
      icon: faLeaf,
      title: 'Kakovost',
      text: 'Vsak izdelek preizkusimo, preden ga dodamo v ponudbo.',
    },
    {
      icon: faHandshake,
      title: 'Zaupanje',
      text: 'Jasne cene, varen nakup in vračilo v 30 dneh.',
    },
  ];

  protected readonly faq = [
    {
      id: 'dostava',
      q: 'Kako poteka dostava?',
      a: 'Naročila pošljemo v 1–2 delovnih dneh. Dostava je brezplačna za naročila nad 40 €, sicer stane 3,90 €.',
    },
    {
      id: 'vracila',
      q: 'Ali lahko izdelek vrnem?',
      a: 'Da. Nepoškodovan izdelek lahko vrneš v 30 dneh od prejema, kupnino ti povrnemo v 14 dneh.',
    },
    {
      id: 'pogoji',
      q: 'Kje najdem pogoje poslovanja?',
      a: 'Pogoji poslovanja in politika zasebnosti bodo objavljeni ob zagonu trgovine.',
    },
  ];
}
