import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ability-text',
  imports: [],
  templateUrl: './ability-text.html',
  styleUrl: './ability-text.css',
})
export class AbilityText {
  name = input.required<string>();
  description = input.required<string>();
}
