import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { CoinIcon } from '@game/shared/icons/coin-icon/coin-icon';
import { PurseIcon } from '@game/shared/icons/purse-icon/purse-icon';
import {
  Character,
  CharacterStatField,
  UpdateCharacterStatsBody,
} from '@game/warhammer/sheet/sheet.types';

@Component({
  selector: 'app-money',
  imports: [CoinIcon, PurseIcon, EditableNumber],
  templateUrl: './money.html',
  // a section of the Statistiche box: no box of its own
  host: { class: 'block' },
  styleUrl: './money.css',
})
export class Money {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  money = computed(() => {
    const c = this.character();
    return [
      { field: 'moneyGold', label: 'Corone', metal: 'gold', value: c.moneyGold },
      {
        field: 'moneySilver',
        label: 'Scellini',

        metal: 'silver',
        value: c.moneySilver,
      },
      { field: 'moneyCopper', label: 'Penny', metal: 'bronze', value: c.moneyCopper },
    ] as const;
  });

  onUpdate(field: CharacterStatField, value: number) {
    this.statsUpdate.emit({ [field]: value });
  }
}
