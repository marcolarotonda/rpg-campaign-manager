import { Component, computed, input, output } from '@angular/core';
import { GaugeStat } from '@game/shared/gauge-stat/gauge-stat';
import { FateIcon } from '@game/shared/icons/fate-icon/fate-icon';
import { FortuneIcon } from '@game/shared/icons/fortune-icon/fortune-icon';
import { HealthIcon } from '@game/shared/icons/health-icon/health-icon';
import { ResilienceIcon } from '@game/shared/icons/resilience-icon/resilience-icon';
import { ResolveIcon } from '@game/shared/icons/resolve-icon/resolve-icon';
import {
  Character,
  CharacterStatField,
  UpdateCharacterStatsBody,
} from '@game/warhammer/sheet/sheet.types';

/** A stat with no field is computed by the backend: shown, not editable. */
type Stat = { field: CharacterStatField | null; value: number };

@Component({
  selector: 'app-secondary-stats',
  imports: [HealthIcon, FateIcon, FortuneIcon, ResilienceIcon, ResolveIcon, GaugeStat],
  templateUrl: './secondary-stats.html',
  // a section of the Statistiche box: no box of its own
  host: { class: 'block' },
  styleUrl: './secondary-stats.css',
})
export class SecondaryStats {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /**
   * The pools shown as "current / max", one per row with a slider. Fortuna is refilled by
   * Fato and Risolutezza by Resilienza: each pair shares a color.
   */
  pools = computed(() => {
    const c = this.character();
    const stat = (field: CharacterStatField): Stat => ({ field, value: c[field] });
    return [
      {
        icon: 'health',
        label: 'Ferite',
        rangeClass: 'range-error',
        current: stat('healthCurrent'),
        // derived from characteristics and talents
        max: { field: null, value: c.healthMax },
      },
      {
        icon: 'fate',
        label: 'Fato',
        rangeClass: 'range-accent',
        current: stat('fateCurrent'),
        max: stat('fateMax'),
      },
      {
        icon: 'fortune',
        label: 'Fortuna',
        rangeClass: 'range-accent',
        current: stat('fortuneCurrent'),
        max: stat('fortuneMax'),
      },
      {
        icon: 'resilience',
        label: 'Resilienza',
        rangeClass: 'range-info',
        current: stat('resilienceCurrent'),
        max: stat('resilienceMax'),
      },
      {
        icon: 'resolve',
        label: 'Risolutezza',
        rangeClass: 'range-info',
        current: stat('resolveCurrent'),
        max: stat('resolveMax'),
      },
    ] as const;
  });

  onUpdate(field: CharacterStatField | null, value: number) {
    if (field !== null) {
      this.statsUpdate.emit({ [field]: value });
    }
  }
}
