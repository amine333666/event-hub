import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="en-tete">
      <a routerLink="/evenements" class="logo">EventHub</a>
      <nav>
        <a routerLink="/evenements" routerLinkActive="actif">Événements</a>
        <a routerLink="/mes-reservations" routerLinkActive="actif">
          Mes réservations ({{ reservations.nombre() }})
        </a>
        @if (session.estOrganisateur()) {
          <a routerLink="/organisateur/nouveau" routerLinkActive="actif">Nouvel événement</a>
        }
      </nav>
      <div class="auth">
        @if (session.connecte()) {
          <span>{{ session.utilisateur()?.nom }}</span>
          <button type="button" (click)="deconnecter()">Déconnexion</button>
        } @else {
          <a routerLink="/connexion" routerLinkActive="actif">Connexion</a>
        }
      </div>
    </header>
  `,
  styleUrl: './en-tete.css',
})
export class EnTete {
  private router = inject(Router);
  session = inject(Session);
  reservations = inject(Reservations);

  deconnecter() {
    this.session.deconnecter();
    this.router.navigateByUrl('/evenements');
  }
}
