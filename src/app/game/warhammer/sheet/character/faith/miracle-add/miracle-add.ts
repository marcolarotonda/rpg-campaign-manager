import { Component, input, output } from '@angular/core';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { Tooltip } from '@game/shared/tooltip';
import { AvailableMiracle } from '@game/warhammer/sheet/sheet.types';

/** Picks a miracle of the cult, showing what it costs (never spent). */
@Component({
  selector: 'app-miracle-add',
  imports: [InlineAddPanel, Tooltip],
  templateUrl: './miracle-add.html',
  styleUrl: './miracle-add.css',
})
export class MiracleAdd {
  availableMiracles = input<AvailableMiracle[] | null>(null);
  isLoading = input(false);
  isAdding = input(false);

  /** Fired when the panel opens: the list is loaded on demand. */
  availableRequest = output<void>();
  /** The miracle id to add. */
  miracleAdd = output<number>();

  /** "Gratuito" for the first miracle, given by the talent; else "100 PE", "200 PE"... */
  costLabel(cost: number): string {
    return cost === 0 ? 'Gratuito' : `${cost} PE`;
  }

  selectMiracle(id: number, panel: InlineAddPanel) {
    this.miracleAdd.emit(id);
    panel.close();
  }
}
