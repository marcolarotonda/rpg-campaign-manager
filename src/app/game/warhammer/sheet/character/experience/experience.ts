import { Component, computed, input, output, signal } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { ExpIcon } from '@game/shared/icons/exp-icon/exp-icon';
import { Character, UpdateCharacterStatsBody } from '@game/warhammer/sheet/sheet.types';
import { Tooltip } from '@game/shared/tooltip';

@Component({
  selector: 'app-experience',
  imports: [Tooltip, ExpIcon, EditableNumber],
  templateUrl: './experience.html',
  // a section of the Statistiche box: no box of its own
  host: { class: 'block' },
  styleUrl: './experience.css',
})
export class Experience {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /** Only current and spent are stored: the total follows from them. */
  totalExperience = computed(() => {
    const c = this.character();
    return c.expActual + c.expSpent;
  });

  experienceError = signal('');

  /** Editing the current experience changes the total (e.g. the GM awards PE). */
  onCurrentExperienceUpdate(expActual: number) {
    this.experienceError.set('');
    this.statsUpdate.emit({ expActual });
  }

  /**
   * Spending moves PE from current to spent, so the total stays the same; lowering the spent
   * value gives them back.
   */
  onSpentExperienceUpdate(expSpent: number) {
    const c = this.character();
    const expActual = c.expActual - (expSpent - c.expSpent);
    if (expActual < 0) {
      this.experienceError.set(`PE attuali insufficienti: ne restano ${c.expActual}.`);
      return;
    }
    this.experienceError.set('');
    this.statsUpdate.emit({ expActual, expSpent });
  }
}
