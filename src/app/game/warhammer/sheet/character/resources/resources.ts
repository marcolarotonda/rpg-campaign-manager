import { Component, computed, input, output, signal } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { ExpIcon } from '@game/shared/icons/exp-icon/exp-icon';
import { GoldIcon } from '@game/shared/icons/gold-icon/gold-icon';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import {
  Character,
  CharacterStatField,
  UpdateCharacterStatsBody,
} from '@game/warhammer/sheet/sheet.types';

@Component({
  selector: 'app-resources',
  imports: [OrnateBox, ExpIcon, GoldIcon, EditableNumber],
  templateUrl: './resources.html',
  styleUrl: './resources.css',
})
export class Resources {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /** Only current and spent are stored: the total follows from them. */
  totalExperience = computed(() => {
    const c = this.character();
    return c.expActual + c.expSpent;
  });

  experienceError = signal('');

  money = computed(() => {
    const c = this.character();
    return [
      { field: 'moneyGold' as const, label: 'Corone', value: c.moneyGold },
      { field: 'moneySilver' as const, label: 'Scellini', value: c.moneySilver },
      { field: 'moneyCopper' as const, label: 'Penny', value: c.moneyCopper },
    ];
  });

  onUpdate(field: CharacterStatField, value: number) {
    this.statsUpdate.emit({ [field]: value });
  }

  /** Editing the current experience changes the total (e.g. the GM awards PE). */
  onCurrentExperienceUpdate(expActual: number) {
    this.experienceError.set('');
    this.statsUpdate.emit({ expActual });
  }

  /**
   * Spending moves PE from current to spent, so the total stays the same; lowering the spent
   * value gives them back.
   */
  onSpentExperienceUpdate(expSpent: number) {
    const c = this.character();
    const expActual = c.expActual - (expSpent - c.expSpent);
    if (expActual < 0) {
      this.experienceError.set(`PE attuali insufficienti: ne restano ${c.expActual}.`);
      return;
    }
    this.experienceError.set('');
    this.statsUpdate.emit({ expActual, expSpent });
  }
}
