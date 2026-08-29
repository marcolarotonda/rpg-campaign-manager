import { Component, inject, signal } from '@angular/core';
import { SheetService } from './sheet.service';
import {
  Character,
  ClassAbilities,
  CreateItemBody,
  NewItem,
  UpdateCharacterField,
  UpdateCharacteristicValueBody,
  UpdateItemBody,
} from './sheet.types';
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

  availableClassAbilities = signal<ClassAbilities[] | null>(null);
  isLoadingClassAbilities = signal(false);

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

  onItemAdd(item: NewItem) {
    const current = this.character();
    if (!current) return;

    const body: CreateItemBody = {
      name: item.name,
      characterId: current.id,
      quantity: item.quantity,
      ...(item.description !== null && { description: item.description }),
      ...(item.value !== null && { value: item.value }),
    };

    this.sheetService.addItem(body).subscribe({
      next: ({ itemId }) =>
        this.character.set({
          ...current,
          items: [...current.items, { ...item, id: itemId, characterId: current.id }],
        }),
      error: () => this.errorMessage.set("Impossibile aggiungere l'oggetto."),
    });
  }

  onItemUpdate(update: { id: number; changes: UpdateItemBody }) {
    const current = this.character();
    if (!current) return;

    this.sheetService.updateItem(update.id, update.changes).subscribe({
      next: () =>
        this.character.set({
          ...current,
          items: current.items.map((item) =>
            item.id === update.id ? { ...item, ...update.changes } : item,
          ),
        }),
      error: () => this.errorMessage.set("Impossibile salvare le modifiche all'oggetto."),
    });
  }

  onItemDelete(id: number) {
    const current = this.character();
    if (!current) return;

    this.sheetService.deleteItem(id).subscribe({
      next: () =>
        this.character.set({
          ...current,
          items: current.items.filter((item) => item.id !== id),
        }),
      error: () => this.errorMessage.set("Impossibile eliminare l'oggetto."),
    });
  }

  onClassAbilitiesRequest() {
    const current = this.character();
    if (!current) return;

    this.isLoadingClassAbilities.set(true);
    this.sheetService.getClassAbilities(current.class.id).subscribe({
      next: (abilities) => {
        const existingIds = new Set(current.classAbilities.map((ability) => ability.id));
        this.availableClassAbilities.set(
          abilities.filter((ability) => !existingIds.has(ability.id)),
        );
        this.isLoadingClassAbilities.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossibile caricare le abilità disponibili.');
        this.isLoadingClassAbilities.set(false);
      },
    });
  }

  onClassAbilityAdd(classAbilityId: number) {
    const current = this.character();
    if (!current) return;

    const ability = this.availableClassAbilities()?.find(
      (candidate) => candidate.id === classAbilityId,
    );
    if (!ability) return;

    this.sheetService.addClassAbility({ classAbilityId }).subscribe({
      next: () => {
        this.character.set({
          ...current,
          classAbilities: [...current.classAbilities, ability],
        });
        this.availableClassAbilities.set(
          (this.availableClassAbilities() ?? []).filter(
            (candidate) => candidate.id !== classAbilityId,
          ),
        );
      },
      error: () => this.errorMessage.set("Impossibile aggiungere l'abilità."),
    });
  }

  onClassAbilityDelete(classAbilityId: number) {
    const current = this.character();
    if (!current) return;

    this.sheetService.deleteClassAbility({ classAbilityId }).subscribe({
      next: () =>
        this.character.set({
          ...current,
          classAbilities: current.classAbilities.filter(
            (ability) => ability.id !== classAbilityId,
          ),
        }),
      error: () => this.errorMessage.set("Impossibile rimuovere l'abilità."),
    });
  }

  onCharacteristicValueUpdate(update: UpdateCharacteristicValueBody) {
    const current = this.character();
    if (!current) return;

    this.sheetService.updateCharacteristicValue(update).subscribe({
      next: () =>
        this.character.set({
          ...current,
          characteristicValues: current.characteristicValues.map((cv) =>
            cv.characteristicId === update.characteristicId ? { ...cv, ...update } : cv,
          ),
        }),
      error: () => this.errorMessage.set('Impossibile salvare le modifiche alle caratteristiche'),
    });
  }
}
