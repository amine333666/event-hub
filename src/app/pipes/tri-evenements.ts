import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places-desc';

@Pipe({ name: 'triEvenements', standalone: true, pure: true })
export class TriEvenementsPipe implements PipeTransform {
  transform(evenements: Evenement[], critere: CritereTri): Evenement[] {
    const copie = [...evenements];
    if (critere === 'date-asc') {
      return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
    }
    if (critere === 'date-desc') {
      return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
    }
    return copie.sort(
      (a, b) => b.capacite - b.placesReservees - (a.capacite - a.placesReservees)
    );
  }
}
