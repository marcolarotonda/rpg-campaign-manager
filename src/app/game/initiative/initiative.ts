import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/lut/sheet/auto-focus';
import { EditableNumber } from '@game/lut/sheet/editable-number/editable-number';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { InitiativeAdd } from './initiative-add/initiative-add';
import { InitiativeStreamService } from './initiative-stream.service';
import { InitiativeService } from './initiative.service';
import { InitiativeItem, InitiativeItemUpdate } from './initiative.types';

@Component({
  selector: 'app-initiative',
  imports: [OrnateBox, InitiativeAdd, FormsModule, AutoFocus, EditableNumber],
  templateUrl: './initiative.html',
  styleUrl: './initiative.css',
})
export class Initiative {
  private initiativeService = inject(InitiativeService);
  private initiativeStreamService = inject(InitiativeStreamService);

  isLoading = signal(false);
  errorMessage = signal('');
  initiativeOrder = signal<InitiativeItem[] | null>(null);

  sortedInitiativeOrder = computed(() =>
    [...(this.initiativeOrder() ?? [])].sort((a, b) => a.order - b.order),
  );
  hasInitiative = computed(() => (this.initiativeOrder()?.length ?? 0) > 0);

  isConfirmingCalculate = signal(false);
  isDeleting = signal(false);
  isConfirmingDelete = signal(false);

  draggedItemId = signal<number | null>(null);

  constructor() {
    this.isLoading.set(true);

    this.initiativeStreamService
      .connect()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (initiativeOrder) => {
          this.initiativeOrder.set(initiativeOrder);
          this.isLoading.set(false);
          this.errorMessage.set('');
        },
      });
  }

  onCalculateClick() {
    if (this.hasInitiative()) {
      this.isConfirmingCalculate.set(true);
      return;
    }
    this.calculate();
  }

  cancelCalculate() {
    this.isConfirmingCalculate.set(false);
  }

  confirmCalculate() {
    this.isConfirmingCalculate.set(false);
    this.calculate();
  }

  private calculate() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.initiativeService.calculate().subscribe({
      next: (initiativeOrder) => {
        this.initiativeOrder.set(initiativeOrder);
        this.isLoading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          err.status === 404
            ? "Un personaggio non ha impostato la caratteristica necessaria per il calcolo dell'iniziativa."
            : "Impossibile calcolare l'iniziativa.",
        );
      },
    });
  }

  onAdded(initiativeOrder: InitiativeItem[]) {
    this.initiativeOrder.set(initiativeOrder);
  }

  onDragStart(event: DragEvent, item: InitiativeItem) {
    this.draggedItemId.set(item.id);
    event.dataTransfer?.setData('text/plain', String(item.id));
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  }

  onDragEnd() {
    this.draggedItemId.set(null);
  }

  onDrop(event: DragEvent, targetItem: InitiativeItem) {
    event.preventDefault();

    const draggedId = this.draggedItemId();
    this.draggedItemId.set(null);
    if (draggedId === null || draggedId === targetItem.id) return;

    const current = this.sortedInitiativeOrder();
    const draggedIndex = current.findIndex((item) => item.id === draggedId);
    const targetIndex = current.findIndex((item) => item.id === targetItem.id);
    if (draggedIndex === -1 || targetIndex === -1) return;

    const reordered = [...current];
    const [dragged] = reordered.splice(draggedIndex, 1);
    reordered.splice(targetIndex, 0, dragged);

    const renumbered = reordered.map((item, index) => ({ ...item, order: index }));
    this.initiativeOrder.set(renumbered);

    this.initiativeService.updateOrder(draggedId, targetIndex).subscribe({
      error: () => this.errorMessage.set('Impossibile salvare il nuovo ordine.'),
    });
  }

  editingCombatantId = signal<number | null>(null);
  draftCombatant = signal('');

  isEditingCombatant(item: InitiativeItem) {
    return this.editingCombatantId() === item.id;
  }

  startEditCombatant(item: InitiativeItem) {
    this.editingCombatantId.set(item.id);
    this.draftCombatant.set(item.combatant);
  }

  confirmEditCombatant(item: InitiativeItem) {
    if (!this.isEditingCombatant(item)) return;

    const value = this.draftCombatant().trim();
    this.editingCombatantId.set(null);

    if (value !== '' && value !== item.combatant) {
      this.updateItem(item.id, { name: value });
    }
  }

  onValueUpdate(item: InitiativeItem, value: number) {
    this.updateItem(item.id, { value });
  }

  private updateItem(id: number, changes: InitiativeItemUpdate) {
    this.initiativeService.update(id, changes).subscribe({
      error: () => this.errorMessage.set("Impossibile salvare le modifiche all'iniziativa."),
    });
  }

  startConfirmingDelete() {
    this.isConfirmingDelete.set(true);
  }

  cancelDelete() {
    this.isConfirmingDelete.set(false);
  }

  onDelete() {
    this.isDeleting.set(true);
    this.errorMessage.set('');

    this.initiativeService.delete().subscribe({
      next: () => {
        this.isDeleting.set(false);
        this.isConfirmingDelete.set(false);
        this.initiativeOrder.set([]);
      },
      error: () => {
        this.isDeleting.set(false);
        this.errorMessage.set("Impossibile eliminare l'iniziativa.");
      },
    });
  }
}
