import { inject } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { debounceTime, map, switchMap, catchError, of, timer } from 'rxjs';
import { ApiService } from '../services/api.service';

export function emailExistsValidator(): AsyncValidatorFn {
  const api = inject(ApiService);

  return (control: AbstractControl) => {

    if (!control.value) {
      return of(null); // 🔥 musí být Observable
    }

    return timer(300).pipe( // 🔥 debounce správně
      switchMap(() =>
        api.get('/api/users/check-email', {
          params: { email: control.value }
        })
      ),
      map((res: any): ValidationErrors | null => {
        return res?.exists ? { emailTaken: true } : null;
      }),
      catchError(() => of(null)) // 🔥 KRITICKÉ – nikdy nesmí spadnout
    );
  };
}