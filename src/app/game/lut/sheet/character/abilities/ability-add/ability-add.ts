import { Component, input, output } from '@angular/core';
import { ClassAbilities } from '@game/lut/sheet/character/abilities/abilities.types';
import { InlineAddPanel } from '@game/lut/sheet/inline-add-panel/inline-add-panel';
import { AbilityText } from '@game/lut/sheet/ability-text/ability-text';

@Component({
  selector: 'app-ability-add',
  imports: [InlineAddPanel, AbilityText],
  templateUrl: './ability-add.html',
  styleUrl: './ability-add.css',
})
export class AbilityAdd {
  isLoadingAvailableAbilities = input(false);
  availableAbilities = input<ClassAbilities[] | null>(null);

  abilityAdd = output<number>();
  availableRequest = output<void>();

  selectAbility(classAbilityId: number, panel: InlineAddPanel) {
    this.abilityAdd.emit(classAbilityId);
    panel.close();
  }
}
