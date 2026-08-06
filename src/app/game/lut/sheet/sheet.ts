import { Component, computed, inject, signal } from '@angular/core';
import { SheetService } from './sheet.service';
import { Character } from './sheet.types';

@Component({
  selector: 'app-sheet',
  imports: [],
  templateUrl: './sheet.html',
  styleUrl: './sheet.css',
})
export class Sheet {
  private sheetService = inject(SheetService);

  isLoading = signal(false);
  errorMessage = signal('');
  character = signal<Character | null>(null);

  sortedCharacteristics = computed(() =>
    [...(this.character()?.characteristicValues ?? [])].sort(
      (a, b) => a.characteristic.order - b.characteristic.order,
    ),
  );

  merit = computed(() =>
    this.character()
      ?.characteristicValues.filter((cv) => cv.merit === true)
      .map((cv) => cv.characteristic.name),
  );

  constructor() {
    this.isLoading.set(true);
    this.sheetService.getSheet().subscribe({
      next: (character) => {
        this.character.set(character);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossibile caricare la scheda del personaggio.');
        this.isLoading.set(false);
      },
    });
  }
}
