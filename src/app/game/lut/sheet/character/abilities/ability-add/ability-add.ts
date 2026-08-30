import { Component, input, output } from '@angular/core';
import { ClassAbilities } from '@game/lut/sheet/sheet.types';
import { InlineAddPanel } from '@game/lut/sheet/inline-add-panel/inline-add-panel';

@Component({
  selector: 'app-ability-add',
  imports: [InlineAddPanel],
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
