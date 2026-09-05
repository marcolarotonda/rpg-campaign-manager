import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InitiativeItem } from '@game/initiative/initiative.types';
import { AutoFocus } from '@game/lut/sheet/auto-focus';
import { InlineAddPanel } from '@game/lut/sheet/inline-add-panel/inline-add-panel';
import { InitiativeAddService } from './initiative-add.service';
import { LabeledField } from './labeled-field/labeled-field';

@Component({
  selector: 'app-initiative-add',
  imports: [FormsModule, AutoFocus, InlineAddPanel, LabeledField],
  templateUrl: './initiative-add.html',
  styleUrl: './initiative-add.css',
})
export class InitiativeAdd {
  private initiativeAddService = inject(InitiativeAddService);

  added = output<InitiativeItem[]>();

  draftName = signal('');
  draftQuantity = signal<number | null>(1);
  draftDices = signal<number | null>(1);
  draftModifier = signal<number | null>(0);
  draftMerit = signal(false);

  isSubmitting = signal(false);
  errorMessage = signal('');

  canConfirm = computed(() => this.draftName().trim() !== '');

  resetDraft() {
    this.draftName.set('');
    this.draftQuantity.set(1);
    this.draftDices.set(1);
    this.draftModifier.set(0);
    this.draftMerit.set(false);
    this.errorMessage.set('');
  }

  confirmAdd(panel: InlineAddPanel) {
    if (!this.canConfirm()) return;

    const quantity = this.draftQuantity();
    const dices = this.draftDices();
    const modifier = this.draftModifier();

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    this.initiativeAddService
      .add({
        name: this.draftName().trim(),
        ...(quantity !== null && !Number.isNaN(quantity) && quantity > 0 && { quantity }),
        ...(dices !== null && !Number.isNaN(dices) && dices > 0 && { dices }),
        ...(modifier !== null && !Number.isNaN(modifier) && { modifier }),
        ...(this.draftMerit() && { merit: true }),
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
