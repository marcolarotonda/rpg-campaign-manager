import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { FateIcon } from '@game/shared/icons/fate-icon/fate-icon';
import { FortuneIcon } from '@game/shared/icons/fortune-icon/fortune-icon';
import { HealthIcon } from '@game/shared/icons/health-icon/health-icon';
import { ResilienceIcon } from '@game/shared/icons/resilience-icon/resilience-icon';
import { ResolveIcon } from '@game/shared/icons/resolve-icon/resolve-icon';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import {
  Character,
  CharacterStatField,
  UpdateCharacterStatsBody,
} from '@game/warhammer/sheet/sheet.types';

type Stat = { field: CharacterStatField; value: number };

@Component({
  selector: 'app-secondary-stats',
  imports: [
    OrnateBox,
    HealthIcon,
    FateIcon,
    FortuneIcon,
    ResilienceIcon,
    ResolveIcon,
    EditableNumber,
    NgTemplateOutlet,
  ],
  templateUrl: './secondary-stats.html',
  styleUrl: './secondary-stats.css',
})
export class SecondaryStats {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /**
   * The pools shown as "current / max", one per row with its gauge. Fortuna is refilled by
   * Fato and Risolutezza by Resilienza: each pair shares a color.
   */
  pools = computed(() => {
    const c = this.character();
    const stat = (field: CharacterStatField): Stat => ({ field, value: c[field] });
    return [
      {
        icon: 'health',
        label: 'Ferite',
        progressClass: 'progress-error',
        current: stat('healthCurrent'),
        max: stat('healthMax'),
      },
      {
        icon: 'fate',
        label: 'Fato',
        progressClass: 'progress-accent',
        current: stat('fateCurrent'),
        max: stat('fateMax'),
      },
      {
        icon: 'fortune',
        label: 'Fortuna',
        progressClass: 'progress-accent',
        current: stat('fortuneCurrent'),
        max: stat('fortuneMax'),
      },
      {
        icon: 'resilience',
        label: 'Resilienza',
        progressClass: 'progress-info',
        current: stat('resilienceCurrent'),
        max: stat('resilienceMax'),
      },
      {
        icon: 'resolve',
        label: 'Risolutezza',
        progressClass: 'progress-info',
        current: stat('resolveCurrent'),
        max: stat('resolveMax'),
      },
    ] as const;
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
