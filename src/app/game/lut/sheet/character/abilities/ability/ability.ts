import { Component, input } from '@angular/core';

@Component({
  selector: 'li[app-ability]',
  imports: [],
  templateUrl: './ability.html',
  styleUrl: './ability.css',
})
export class Ability {
  name = input.required<string>();
  description = input.required<string>();
}
