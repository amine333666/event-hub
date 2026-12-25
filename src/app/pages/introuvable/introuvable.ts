import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-introuvable',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>404 - Page introuvable</h1>
    <p>L'adresse demandée n'existe pas.</p>
    <a routerLink="/evenements">Retour à la liste des événements</a>
  `,
})
export class Introuvable {}
