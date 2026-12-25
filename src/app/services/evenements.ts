import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private _liste = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly liste = this._liste.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find((e) => e.id === id);
  }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
    const maxId = this._liste().reduce((max, e) => (e.id > max ? e.id : max), 0);
    const nouveau: Evenement = {
      ...donnees,
      id: maxId + 1,
      placesReservees: 0,
    };
    this._liste.update((liste) => [...liste, nouveau]);
    return nouveau;
  }

  mettreAJourPlaces(evenementId: number, delta: number) {
    this._liste.update((liste) =>
      liste.map((e) =>
        e.id === evenementId
          ? { ...e, placesReservees: Math.max(0, Math.min(e.capacite, e.placesReservees + delta)) }
          : e
      )
    );
  }
}
