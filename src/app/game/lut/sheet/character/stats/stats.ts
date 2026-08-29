import { Component, input, output } from '@angular/core';
import { CharacterResources, CharacterStats, UpdateCharacterField } from '../../sheet.types';
import { GaugeStat } from './gauge-stat/gauge-stat';
import { NumberStat } from './number-stat/number-stat';

type StatField = Exclude<keyof UpdateCharacterField, 'name'>;

@Component({
  selector: 'app-stats',
  imports: [GaugeStat, NumberStat],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  characterStats = input.required<CharacterStats>();
  resources = input.required<CharacterResources>();

  statUpdate = output<UpdateCharacterField>();

  onFieldUpdate(field: StatField, value: number) {
    this.statUpdate.emit({ [field]: value });
  }
}
