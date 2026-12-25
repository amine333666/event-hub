import { Component, input } from '@angular/core';
import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-badge-categorie',
  standalone: true,
  template: `
    @switch (categorie()) {
      @case ('atelier') {
        <span class="badge atelier">Atelier</span>
      }
      @case ('conference') {
        <span class="badge conference">Conférence</span>
      }
      @case ('competition') {
        <span class="badge competition">Compétition</span>
      }
      @case ('sortie') {
        <span class="badge sortie">Sortie</span>
      }
    }
  `,
  styles: [`
    .badge { padding: 3px 10px; border-radius: 12px; font-size: 0.78rem; font-weight: 600; color: #fff; }
    .atelier { background: #2563eb; }
    .conference { background: #7c3aed; }
    .competition { background: #dc2626; }
    .sortie { background: #059669; }
  `],
})
export class BadgeCategorie {
  categorie = input.required<Categorie>();
}
