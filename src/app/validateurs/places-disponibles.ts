import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(placesRestantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = Number(control.value);
    if (isNaN(valeur) || control.value === '' || control.value === null) {
      return null;
    }
    return valeur > placesRestantes
      ? { placesDisponibles: { max: placesRestantes } }
      : null;
  };
}
