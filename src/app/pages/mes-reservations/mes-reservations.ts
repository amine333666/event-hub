import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-mes-reservations',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private evenements = inject(Evenements);
  reservations = inject(Reservations);

  details = computed(() =>
    this.reservations.mesReservations().map((r) => ({
      ...r,
      evenement: this.evenements.trouver(r.evenementId),
    }))
  );

  annuler(id: number) {
    this.reservations.annuler(id);
  }
}
