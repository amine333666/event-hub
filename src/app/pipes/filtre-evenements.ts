import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements', standalone: true, pure: true })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: Categorie | ''
  ): Evenement[] {
    const q = recherche.trim().toLowerCase();
    return evenements.filter((e) => {
      const matchTexte =
        !q || e.titre.toLowerCase().includes(q) || e.club.toLowerCase().includes(q);
      const matchCat = !categorie || e.categorie === categorie;
      return matchTexte && matchCat;
    });
  }
}
