import { Component, input, output, signal } from '@angular/core';
import { ClassAbilities } from '@game/lut/sheet/sheet.types';

@Component({
  selector: 'app-ability-add',
  imports: [],
  templateUrl: './ability-add.html',
  styleUrl: './ability-add.css',
})
export class AbilityAdd {
  isSelecting = signal(false);

  isLoadingAvailableAbilities = input(false);
  availableAbilities = input<ClassAbilities[] | null>(null);

  abilityAdd = output<number>();
  availableRequest = output<void>();

  toggleSelecting() {
    const next = !this.isSelecting();
    this.isSelecting.set(next);
    if (next) {
      this.availableRequest.emit();
    }
  }
  selectAbility(classAbilityId: number) {
    this.abilityAdd.emit(classAbilityId);
    this.isSelecting.set(false);
  }

  cancelSelecting() {
    this.isSelecting.set(false);
  }
}
