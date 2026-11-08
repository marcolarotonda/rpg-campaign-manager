import { Component, input, output } from '@angular/core';
import { CharacterResources, CharacterStats, StatField } from './stats.types';
import { UpdateCharacterField } from '../character.types';
import { GaugeStat } from '@game/shared/gauge-stat/gauge-stat';
import { NumberStat } from '@game/shared/number-stat/number-stat';
import { HealthIcon } from '@game/shared/icons/health-icon/health-icon';
import { ManaIcon } from '@game/lut/sheet/icons/mana-icon/mana-icon';
import { ArmorIcon } from '@game/shared/icons/armor-icon/armor-icon';
import { ExpIcon } from '@game/shared/icons/exp-icon/exp-icon';
import { GoldIcon } from '@game/shared/icons/gold-icon/gold-icon';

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
