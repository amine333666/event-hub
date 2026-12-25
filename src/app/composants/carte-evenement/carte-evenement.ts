import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  standalone: true,
  imports: [DatePipe, RouterLink, BadgeCategorie],
  templateUrl: 'carte-evenement.html',
  styleUrl: 'carte-evenement.css',
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  estFavori = input(false);
  toggleFavori = output<number>();

  estPasse = computed(() => this.evenement().date.getTime() < Date.now());
}
