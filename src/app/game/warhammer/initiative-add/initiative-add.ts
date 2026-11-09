import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InitiativeItem } from '@game/initiative/initiative.types';
import { AutoFocus } from '@game/shared/auto-focus';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { InitiativeAddService } from './initiative-add.service';

const isNumber = (value: number | null): value is number => value !== null && !Number.isNaN(value);

/**
 * Adds NPCs to the initiative: no roll, they take their place by Initiative, then Agility
 * (the backend settles the ties).
 */
@Component({
  selector: 'app-initiative-add',
  imports: [FormsModule, AutoFocus, InlineAddPanel],
  templateUrl: './initiative-add.html',
  styleUrl: './initiative-add.css',
})
export class InitiativeAdd {
  private initiativeAddService = inject(InitiativeAddService);

  added = output<InitiativeItem[]>();

  draftName = signal('');
  draftQuantity = signal<number | null>(1);
  draftInitiative = signal<number | null>(null);
  draftAgility = signal<number | null>(null);

  isSubmitting = signal(false);
  errorMessage = signal('');

  canConfirm = computed(
    () =>
      this.draftName().trim() !== '' &&
      isNumber(this.draftInitiative()) &&
      this.draftInitiative()! >= 0 &&
      isNumber(this.draftAgility()) &&
      this.draftAgility()! >= 0,
  );

  resetDraft() {
    this.draftName.set('');
    this.draftQuantity.set(1);
    this.draftInitiative.set(null);
    this.draftAgility.set(null);
    this.errorMessage.set('');
  }

  confirmAdd(panel: InlineAddPanel) {
    if (!this.canConfirm() || this.isSubmitting()) return;

    const quantity = this.draftQuantity();

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    this.initiativeAddService
      .add({
        name: this.draftName().trim(),
        initiative: this.draftInitiative()!,
        agility: this.draftAgility()!,
        ...(isNumber(quantity) && quantity > 0 && { quantity }),
      })
      .subscribe({
        next: (initiativeOrder) => {
          this.isSubmitting.set(false);
          this.added.emit(initiativeOrder);
          panel.close();
        },
        error: (err: HttpErrorResponse) => {
          this.isSubmitting.set(false);
          this.errorMessage.set(
            err.status === 400 ? 'Dati non validi.' : 'Impossibile aggiungere il combattente.',
          );
        },
      });
  }
}
