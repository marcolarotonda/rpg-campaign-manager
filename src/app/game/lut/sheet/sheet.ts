import { Component, inject, signal } from '@angular/core';
import { SheetService } from './sheet.service';
import { Character, UpdateCharacterField } from './sheet.types';
import { CharacterComponent } from './character/character';

@Component({
  selector: 'app-sheet',
  imports: [CharacterComponent],
  templateUrl: './sheet.html',
  styleUrl: './sheet.css',
})
export class Sheet {
  private sheetService = inject(SheetService);

  isLoading = signal(false);
  errorMessage = signal('');
  character = signal<Character | null>(null);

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

  onFieldUpdate(update: UpdateCharacterField) {
    const current = this.character();
    if (!current) return;

    this.sheetService.updateCharacterField(update).subscribe({
      next: () => this.character.set({ ...current, ...update }),
      error: () => this.errorMessage.set('Impossibile salvare le modifiche.'),
    });
  }
}
