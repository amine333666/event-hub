import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie } from '../../modeles/evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { CritereTri, TriEvenementsPipe } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  evenementsService = inject(Evenements);

  recherche = '';
  categorie: Categorie | '' = '';
  tri: CritereTri = 'date-asc';

  favoris = signal<number[]>([]);

  basculerFavori(id: number) {
    this.favoris.update((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    );
  }
}
