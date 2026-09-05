import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { InitiativeService } from './initiative.service';
import { InitiativeItem } from './initiative.types';

@Component({
  selector: 'app-initiative',
  imports: [OrnateBox],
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

  onCalculate() {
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
}
