import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const dateFuture: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) {
    return null;
  }
  const dateChoisie = new Date(control.value);
  return dateChoisie.getTime() > Date.now() ? null : { dateFuture: true };
};
