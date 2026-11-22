import { Component, computed, input, output } from '@angular/core';
import { GaugeStat } from '@game/shared/gauge-stat/gauge-stat';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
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

type Stat = { field: CharacterStatField; value: number };

@Component({
  selector: 'app-secondary-stats',
  imports: [
    HealthIcon,
    FortuneIcon,
    ResolveIcon,
    FateIcon,
    ResilienceIcon,
    GaugeStat,
    EditableNumber,
  ],
  templateUrl: './secondary-stats.html',
  // a section of the Statistiche box: no box of its own
  host: { class: 'block' },
  styleUrl: './secondary-stats.css',
})
export class SecondaryStats {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /**
   * The pools shown as "current / max", one per row with a slider. Fato and Resilienza are single
   * values (no max) shown at the start of the row of the pool they refill, Fortuna and Risolutezza;
   * Ferite has none, its column stays empty so that the pools line up. The max of every pool is
   * computed by the backend: shown, not editable.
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
        max: c.healthMax,
        // races without strength (e.g. Halfling) skip BF
        maxTitle:
          (c.race.woundsUseStrength ? 'BF + ' : '') +
          '2×BR + BVol, più BR per ogni grado di Gagliardo',
        source: null,
      },
      {
        icon: 'fortune',
        label: 'Fortuna',
        rangeClass: 'range-accent',
        current: stat('fortuneCurrent'),
        max: c.fortuneMax,
        maxTitle: 'Fato + gradi di Fortunato',
        source: { icon: 'fate', label: 'Fato', stat: stat('fate') },
      },
      {
        icon: 'resolve',
        label: 'Risolutezza',
        rangeClass: 'range-info',
        current: stat('resolveCurrent'),
        max: c.resolveMax,
        maxTitle: 'Resilienza + gradi di Risoluto',
        source: { icon: 'resilience', label: 'Resilienza', stat: stat('resilience') },
      },
    ] as const;
  });

  onUpdate(field: CharacterStatField, value: number) {
    this.statsUpdate.emit({ [field]: value });
  }
}
