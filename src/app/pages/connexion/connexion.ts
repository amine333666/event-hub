import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
})
export class Connexion {
  private session = inject(Session);
  private router = inject(Router);

  retour = input('');
  erreur = signal('');

  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    motDePasse: new FormControl('', [Validators.required]),
  });

  seConnecter() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.form.getRawValue();
    if (!this.session.connecter(email ?? '', motDePasse ?? '')) {
      this.erreur.set('Identifiants incorrects.');
      return;
    }
    this.router.navigateByUrl(this.retour() || '/evenements');
  }
}
