import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlacesPipe } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private evenementsService = inject(Evenements);
  reservations = inject(Reservations);

  id = input.required<string>();
  evenement = computed(() => this.evenementsService.trouver(Number(this.id())));

  placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  tauxRemplissage = computed(() => {
    const e = this.evenement();
    return e && e.capacite > 0 ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });

  estPasse = computed(() => {
    const e = this.evenement();
    return e ? e.date.getTime() < Date.now() : false;
  });
}
