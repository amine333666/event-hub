import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private evenements = inject(Evenements);
  private router = inject(Router);

  form = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]),
    description: new FormControl('', [Validators.required, Validators.minLength(20)]),
    categorie: new FormControl<Categorie>('atelier', [Validators.required]),
    club: new FormControl('', [Validators.required]),
    lieu: new FormControl('', [Validators.required]),
    date: new FormControl('', [Validators.required, dateFuture]),
    capacite: new FormControl(20, [Validators.required, Validators.min(5)]),
    gratuit: new FormControl(true),
  });

  publier() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const cree = this.evenements.ajouter({
      titre: v.titre ?? '',
      description: v.description ?? '',
      categorie: v.categorie ?? 'atelier',
      club: v.club ?? '',
      lieu: v.lieu ?? '',
      date: new Date(v.date ?? ''),
      capacite: Number(v.capacite),
      gratuit: Boolean(v.gratuit),
    });
    this.router.navigate(['/evenements', cree.id]);
  }
}
