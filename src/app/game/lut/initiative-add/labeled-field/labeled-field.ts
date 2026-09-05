import { Component, input } from '@angular/core';

@Component({
  selector: 'app-labeled-field',
  imports: [],
  templateUrl: './labeled-field.html',
  styleUrl: './labeled-field.css',
})
export class LabeledField {
  label = input.required<string>();
}
