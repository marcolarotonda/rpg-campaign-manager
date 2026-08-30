import { Component, input, output } from '@angular/core';
import { CharacterResources, CharacterStats, UpdateCharacterField } from '../../sheet.types';
import { GaugeStat } from './gauge-stat/gauge-stat';
import { NumberStat } from './number-stat/number-stat';
import { HealthIcon } from '@game/lut/sheet/icons/health-icon/health-icon';
import { ManaIcon } from '@game/lut/sheet/icons/mana-icon/mana-icon';
import { ArmorIcon } from '@game/lut/sheet/icons/armor-icon/armor-icon';
import { ExpIcon } from '@game/lut/sheet/icons/exp-icon/exp-icon';
import { GoldIcon } from '@game/lut/sheet/icons/gold-icon/gold-icon';

type StatField = Exclude<keyof UpdateCharacterField, 'name'>;

@Component({
  selector: 'app-stats',
  imports: [GaugeStat, NumberStat, HealthIcon, ManaIcon, ArmorIcon, ExpIcon, GoldIcon],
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
