import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { HealthIcon } from '@game/shared/icons/health-icon/health-icon';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import {
  Character,
  CharacterStatField,
  UpdateCharacterStatsBody,
} from '@game/warhammer/sheet/sheet.types';

type Stat = { field: CharacterStatField; value: number };

@Component({
  selector: 'app-secondary-stats',
  imports: [OrnateBox, HealthIcon, EditableNumber, NgTemplateOutlet],
  templateUrl: './secondary-stats.html',
  styleUrl: './secondary-stats.css',
})
export class SecondaryStats {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /** Pools shown as "current / max", each with the spendable points it refills (Fato → Fortuna). */
  pairs = computed(() => {
    const c = this.character();
    const stat = (field: CharacterStatField): Stat => ({ field, value: c[field] });
    return [
      {
        label: 'Fato',
        current: stat('fateCurrent'),
        max: stat('fateMax'),
        subLabel: 'Fortuna',
        subCurrent: stat('fortuneCurrent'),
        subMax: stat('fortuneMax'),
      },
      {
        label: 'Resilienza',
        current: stat('resilienceCurrent'),
        max: stat('resilienceMax'),
        subLabel: 'Risolutezza',
        subCurrent: stat('resolveCurrent'),
        subMax: stat('resolveMax'),
      },
    ];
  });

  /** Camminare and Correre follow from Movimento: only the latter is editable. */
  movement = computed(() => {
    const movement = this.character().movement;
    return [
      { label: 'Camminare', value: movement * 2 },
      { label: 'Correre', value: movement * 4 },
    ];
  });

  onUpdate(field: CharacterStatField, value: number) {
    this.statsUpdate.emit({ [field]: value });
  }
}
