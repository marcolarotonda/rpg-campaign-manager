import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  imports: [ReactiveFormsModule],
  templateUrl: './form-field.html',
  styleUrl: './form-field.css',
})
export class FormField {
  control = input.required<FormControl<string | null>>();
  label = input.required<string>();
  type = input('text');
  placeholder = input('');
  errorText = input('');
  /** Utility classes applied to the wrapping form-control, e.g. spacing to the next field. */
  fieldClass = input('mb-3');

  isInvalid() {
    const control = this.control();
    return control.invalid && control.dirty && control.touched;
  }
}
