import { Component, input, output } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { AbilityText } from '@game/lut/sheet/ability-text/ability-text';

@Component({
  selector: 'li[app-ability]',
  imports: [ConfirmDelete, AbilityText],
  templateUrl: './ability.html',
  styleUrl: './ability.css',
})
export class Ability {
  id = input.required<number>();
  name = input.required<string>();
  description = input.required<string>();
  canDelete = input(false);

  abilityDelete = output<number>();
}
