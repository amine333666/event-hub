import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
})
export class ReservationPage implements OnInit {
  private evenementsService = inject(Evenements);
  private reservations = inject(Reservations);
  private session = inject(Session);

  id = input.required<string>();
  evenement = computed(() => this.evenementsService.trouver(Number(this.id())));
  placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  confirmation = signal(false);

  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    telephone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
    nbPlaces: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(4)]),
    reglement: new FormControl(false, [Validators.requiredTrue]),
  });

  ngOnInit() {
    this.form.patchValue({ nom: this.session.utilisateur()?.nom ?? '' });
    this.form.controls.nbPlaces.addValidators(placesDisponibles(this.placesRestantes()));
    this.form.controls.nbPlaces.updateValueAndValidity();
  }

  soumettre() {
    if (this.form.invalid || !this.evenement()) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.reservations.reserver(
      this.evenement()!.id,
      Number(v.nbPlaces),
      v.telephone ?? ''
    );
    this.confirmation.set(true);
  }
}
