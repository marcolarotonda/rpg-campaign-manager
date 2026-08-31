import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { SheetService } from './sheet.service';
import { Character, UpdateCharacterField } from './character/character.types';
import { ClassAbilities } from './character/abilities/abilities.types';
import { CreateItemBody, NewItem, UpdateItemBody } from './character/equipment/equipment.types';
import { UpdateCharacteristicValueBody } from './character/characteristics/characteristics.types';
import {
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import { CharacterComponent } from './character/character';
import { CharacterCreation } from './character-creation/character-creation';

@Component({
  selector: 'app-sheet',
  imports: [CharacterComponent, CharacterCreation],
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

  characterNotFound = signal(false);
  races = signal<RaceOption[] | null>(null);
  classes = signal<ClassOption[] | null>(null);
  isLoadingCreationData = signal(false);
  isCreatingCharacter = signal(false);
  creationErrorMessage = signal('');
  isDeletingCharacter = signal(false);

  constructor() {
    this.loadSheet();
  }

  private loadSheet() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.characterNotFound.set(false);

    this.sheetService.getSheet().subscribe({
      next: (character) => {
        this.character.set(character);
        this.isLoading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading.set(false);

        if (err.status === 404) {
          this.characterNotFound.set(true);
          this.loadCreationData();
        } else {
          this.errorMessage.set('Impossibile caricare la scheda del personaggio.');
        }
      },
    });
  }

  private loadCreationData() {
    this.isLoadingCreationData.set(true);

    forkJoin({
      races: this.sheetService.getRaces(),
      classes: this.sheetService.getClasses(),
    }).subscribe({
      next: ({ races, classes }) => {
        this.races.set(races);
        this.classes.set(classes);
        this.isLoadingCreationData.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossibile caricare razze e classi disponibili.');
        this.isLoadingCreationData.set(false);
      },
    });
  }

  onCharacterCreate(body: CreateCharacterBody) {
    this.isCreatingCharacter.set(true);
    this.creationErrorMessage.set('');

    this.sheetService.createCharacter(body).subscribe({
      next: () => {
        this.isCreatingCharacter.set(false);
        this.loadSheet();
      },
      error: (err: HttpErrorResponse) => {
        this.isCreatingCharacter.set(false);
        this.creationErrorMessage.set(
          err.status === 409
            ? 'Esiste già un personaggio con questo nome.'
            : 'Impossibile creare il personaggio.',
        );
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
          classAbilities: current.classAbilities.filter((ability) => ability.id !== classAbilityId),
        }),
      error: () => this.errorMessage.set("Impossibile rimuovere l'abilità."),
    });
  }

  onCharacterDelete() {
    this.isDeletingCharacter.set(true);

    this.sheetService.deleteCharacter().subscribe({
      next: () => {
        this.isDeletingCharacter.set(false);
        this.character.set(null);
        this.characterNotFound.set(true);
        this.loadCreationData();
      },
      error: () => {
        this.isDeletingCharacter.set(false);
        this.errorMessage.set('Impossibile eliminare il personaggio.');
      },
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
