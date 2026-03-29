import { AbstractControl, ValidationErrors } from '@angular/forms';
import { TuiDay } from '@taiga-ui/cdk';

export function futureDateValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value as TuiDay | null;
    if (!value) return null;
    
    const today = TuiDay.currentLocal();
    return value.dayAfter(today) ? { futureDate: true } : null;
}