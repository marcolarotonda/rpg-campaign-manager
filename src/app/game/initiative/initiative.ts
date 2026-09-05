import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { InitiativeAdd } from './initiative-add/initiative-add';
import { InitiativeService } from './initiative.service';
import { InitiativeItem } from './initiative.types';

@Component({
  selector: 'app-initiative',
  imports: [OrnateBox, InitiativeAdd],
  templateUrl: './initiative.html',
  styleUrl: './initiative.css',
})
export class Initiative {
  private initiativeService = inject(InitiativeService);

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

  constructor() {
    this.loadCurrent();
  }

  private loadCurrent() {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.initiativeService.getCurrent().subscribe({
      next: (initiativeOrder) => {
        this.initiativeOrder.set(initiativeOrder);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set("Impossibile caricare l'iniziativa.");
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
