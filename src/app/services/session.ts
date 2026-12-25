import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

const COMPTES: { email: string; motDePasse: string; nom: string; role: 'etudiant' | 'organisateur' }[] = [
  { email: 'etudiant@iset.tn', motDePasse: 'etudiant123', nom: 'Amine Ben Ali', role: 'etudiant' },
  { email: 'club@iset.tn', motDePasse: 'club123', nom: 'Club Robotique', role: 'organisateur' },
];

@Injectable({ providedIn: 'root' })
export class Session {
  private _utilisateur = signal<Utilisateur | null>(null);

  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
  readonly estOrganisateur = computed(() => this._utilisateur()?.role === 'organisateur');

  connecter(email: string, motDePasse: string): boolean {
    const trouve = COMPTES.find(
      (c) => c.email.toLowerCase() === email.trim().toLowerCase() && c.motDePasse === motDePasse
    );
    if (!trouve) {
      return false;
    }
    this._utilisateur.set({
      email: trouve.email,
      nom: trouve.nom,
      role: trouve.role,
    });
    return true;
  }

  deconnecter() {
    this._utilisateur.set(null);
  }
}
