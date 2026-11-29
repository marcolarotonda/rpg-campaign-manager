import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { Tooltip } from '@game/shared/tooltip';
import { AvailableMiracle, Faith } from '@game/warhammer/sheet/sheet.types';
import { MiracleAdd } from './miracle-add/miracle-add';
import { PrayerList } from './prayer-list/prayer-list';

/**
 * What the talents Benedizione and Invocazione give: the blessings of the cult (all of them), the
 * miracles picked, and the Sin Points. Shown only to the Blessed.
 */
@Component({
  selector: 'app-faith',
  imports: [OrnateBox, EditableNumber, Tooltip, PrayerList, MiracleAdd],
  templateUrl: './faith.html',
  styleUrl: './faith.css',
})
export class FaithBox {
  faith = input.required<Faith>();
  sin = input.required<number>();
  availableMiracles = input<AvailableMiracle[] | null>(null);
  isLoadingAvailableMiracles = input(false);
  isAddingMiracle = input(false);
  errorMessage = input('');

  sinUpdate = output<number>();
  availableMiraclesRequest = output<void>();
  /** The miracle id to add. */
  miracleAdd = output<number>();
  /** The miracle id to remove. */
  miracleRemove = output<number>();

  /** "Sigmar", or both gods should the two talents be of different cults. */
  cults = computed(() => {
    const { blessing, invocation } = this.faith();
    const names = [blessing?.cult.name, invocation?.cult.name].filter(
      (name): name is string => !!name,
    );
    return [...new Set(names)].join(' · ');
  });
}
