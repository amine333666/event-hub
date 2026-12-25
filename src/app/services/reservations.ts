import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private session = inject(Session);
  private evenements = inject(Evenements);

  private _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();

  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    if (!email) {
      return [];
    }
    return this._liste().filter((r) => r.email === email);
  });

  readonly nombre = computed(() => this.mesReservations().length);

  aDejaReserve(evenementId: number): boolean {
    const email = this.session.utilisateur()?.email;
    if (!email) {
      return false;
    }
    return this._liste().some((r) => r.evenementId === evenementId && r.email === email);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string): boolean {
    const user = this.session.utilisateur();
    const evt = this.evenements.trouver(evenementId);
    if (!user || !evt) {
      return false;
    }
    const maxId = this._liste().reduce((max, r) => (r.id > max ? r.id : max), 0);
    const nouvelle: Reservation = {
      id: maxId + 1,
      evenementId,
      email: user.email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._liste.update((liste) => [...liste, nouvelle]);
    this.evenements.mettreAJourPlaces(evenementId, nbPlaces);
    return true;
  }

  annuler(reservationId: number) {
    const cible = this._liste().find((r) => r.id === reservationId);
    if (!cible) {
      return;
    }
    this._liste.update((liste) => liste.filter((r) => r.id !== reservationId));
    this.evenements.mettreAJourPlaces(cible.evenementId, -cible.nbPlaces);
  }
}
