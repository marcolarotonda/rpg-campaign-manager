import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { Tooltip } from '@game/shared/tooltip';
import { CharacterCharacteristic, CharacteristicUpdate } from '@game/warhammer/sheet/sheet.types';
import { bonus, currentValue } from '../character.utils';

@Component({
  selector: 'app-characteristics',
  imports: [OrnateBox, EditableNumber, Tooltip],
  templateUrl: './characteristics.html',
  styleUrl: './characteristics.css',
})
export class Characteristics {
  characteristics = input.required<CharacterCharacteristic[]>();
  errorMessage = input('');

  characteristicUpdate = output<CharacteristicUpdate>();

  rows = computed(() =>
    this.characteristics().map((c) => ({
      id: c.id,
      name: c.name,
      initial: c.value,
      advancement: c.advancement,
      current: currentValue(c),
      currentFormula:
        c.talentBonus > 0
          ? `Base + Avanzamenti + ${c.talentBonus} (${c.talentBonusSource ?? 'talenti'})`
          : 'Base + Avanzamenti',
      bonus: bonus(c),
    })),
  );

  /**
   * The rows split in two columns, filled top to bottom (first half on the left), as the
   * abilities; on narrow screens they stack back into one list.
   */
  columns = computed(() => {
    const rows = this.rows();
    const half = Math.ceil(rows.length / 2);
    return [rows.slice(0, half), rows.slice(half)].filter((column) => column.length > 0);
  });

  onValueUpdate(characteristicId: number, value: number) {
    this.characteristicUpdate.emit({ characteristicId, value });
  }

  onAdvancementUpdate(characteristicId: number, advancement: number) {
    this.characteristicUpdate.emit({ characteristicId, advancement });
  }
}
