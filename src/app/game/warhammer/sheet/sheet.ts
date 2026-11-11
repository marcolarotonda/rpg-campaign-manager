import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { CharacterComponent } from './character/character';
import { CharacterCreation } from './character-creation/character-creation';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import { SheetService } from './sheet.service';
import {
  AbilityAdvancementUpdate,
  AvailableAbility,
  AvailableTalent,
  Character,
  CharacteristicUpdate,
  ItemUpdate,
  NewItemBody,
  TalentAdvancementUpdate,
  UpdateCharacterStatsBody,
} from './sheet.types';

@Component({
  selector: 'app-sheet',
  imports: [CharacterCreation, CharacterComponent],
  templateUrl: './sheet.html',
  styleUrl: './sheet.css',
})
export class Sheet {
  private sheetService = inject(SheetService);

  isLoading = signal(false);
  errorMessage = signal('');
  character = signal<Character | null>(null);

  characterNotFound = signal(false);
  races = signal<RaceOption[] | null>(null);
  classes = signal<ClassOption[] | null>(null);
  career = signal<CareerOption | null>(null);
  isLoadingCreationData = signal(false);
  isLoadingCareer = signal(false);
  isCreatingCharacter = signal(false);
  creationErrorMessage = signal('');

  availableAbilities = signal<AvailableAbility[] | null>(null);
  isLoadingAvailableAbilities = signal(false);
  isAddingAbility = signal(false);
  abilityErrorMessage = signal('');

  characteristicErrorMessage = signal('');
  statsErrorMessage = signal('');
  availableTalents = signal<AvailableTalent[] | null>(null);
  isLoadingAvailableTalents = signal(false);
  isAddingTalent = signal(false);
  talentErrorMessage = signal('');
  isDeletingCharacter = signal(false);
  isAddingItem = signal(false);
  itemErrorMessage = signal('');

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

  onCareerRequest(careerId: number) {
    this.isLoadingCareer.set(true);
    this.creationErrorMessage.set('');

    this.sheetService.getCareer(careerId).subscribe({
      next: (career) => {
        this.career.set(career);
        this.isLoadingCareer.set(false);
      },
      error: () => {
        this.creationErrorMessage.set('Impossibile caricare la carriera selezionata.');
        this.isLoadingCareer.set(false);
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

  onAvailableAbilitiesRequest() {
    this.isLoadingAvailableAbilities.set(true);
    this.abilityErrorMessage.set('');

    this.sheetService.getAvailableAbilities().subscribe({
      next: (abilities) => {
        this.availableAbilities.set(abilities);
        this.isLoadingAvailableAbilities.set(false);
      },
      error: () => {
        this.abilityErrorMessage.set('Impossibile caricare le abilità disponibili.');
        this.isLoadingAvailableAbilities.set(false);
      },
    });
  }

  onAbilityAdd(specializationId: number) {
    this.isAddingAbility.set(true);
    this.abilityErrorMessage.set('');

    this.sheetService.addAbility(specializationId).subscribe({
      next: () => {
        // no longer available: drop it without reloading the list
        this.availableAbilities.update(
          (abilities) => abilities?.filter((a) => a.id !== specializationId) ?? null,
        );
        this.refreshSheet(
          () => this.isAddingAbility.set(false),
          () =>
            this.abilityErrorMessage.set('Abilità aggiunta, ma impossibile ricaricare la scheda.'),
        );
      },
      error: (err: HttpErrorResponse) => {
        this.isAddingAbility.set(false);
        this.abilityErrorMessage.set(
          err.status === 409
            ? 'Il personaggio ha già questa abilità.'
            : "Impossibile aggiungere l'abilità.",
        );
      },
    });
  }

  onAbilityAdvancementUpdate(update: AbilityAdvancementUpdate) {
    this.abilityErrorMessage.set('');

    this.sheetService.updateAbilityAdvancement(update).subscribe({
      // reloaded rather than patched locally: the backend computes the ability value
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.abilityErrorMessage.set(
              'Avanzamenti salvati, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: () => this.abilityErrorMessage.set('Impossibile salvare gli avanzamenti.'),
    });
  }

  onAbilityRemove(specializationId: number) {
    this.abilityErrorMessage.set('');

    this.sheetService.removeAbility(specializationId).subscribe({
      next: () =>
        // the add panel reloads the available list each time it opens
        this.refreshSheet(
          () => {},
          () =>
            this.abilityErrorMessage.set('Abilità rimossa, ma impossibile ricaricare la scheda.'),
        ),
      error: () => this.abilityErrorMessage.set("Impossibile rimuovere l'abilità."),
    });
  }

  onStatsUpdate(changes: UpdateCharacterStatsBody) {
    this.statsErrorMessage.set('');

    this.sheetService.updateStats(changes).subscribe({
      // nothing else on the sheet depends on these: no reload needed
      next: () => this.character.update((c) => (c ? { ...c, ...changes } : c)),
      error: () => this.statsErrorMessage.set('Impossibile salvare le statistiche.'),
    });
  }

  onCharacteristicUpdate(update: CharacteristicUpdate) {
    this.characteristicErrorMessage.set('');

    this.sheetService.updateCharacteristic(update).subscribe({
      // reloaded rather than patched locally: the ability values depend on it
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.characteristicErrorMessage.set(
              'Caratteristica salvata, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: () => this.characteristicErrorMessage.set('Impossibile salvare la caratteristica.'),
    });
  }

  onAvailableTalentsRequest() {
    this.isLoadingAvailableTalents.set(true);
    this.talentErrorMessage.set('');

    this.sheetService.getAvailableTalents().subscribe({
      next: (talents) => {
        this.availableTalents.set(talents);
        this.isLoadingAvailableTalents.set(false);
      },
      error: () => {
        this.talentErrorMessage.set('Impossibile caricare i talenti disponibili.');
        this.isLoadingAvailableTalents.set(false);
      },
    });
  }

  onTalentAdd(specializationId: number) {
    this.isAddingTalent.set(true);
    this.talentErrorMessage.set('');

    this.sheetService.addTalent(specializationId).subscribe({
      next: () => {
        // no longer available: drop it without reloading the list
        this.availableTalents.update(
          (talents) => talents?.filter((t) => t.id !== specializationId) ?? null,
        );
        this.refreshSheet(
          () => this.isAddingTalent.set(false),
          () =>
            this.talentErrorMessage.set('Talento aggiunto, ma impossibile ricaricare la scheda.'),
        );
      },
      error: (err: HttpErrorResponse) => {
        this.isAddingTalent.set(false);
        this.talentErrorMessage.set(
          err.status === 409
            ? 'Il personaggio ha già questo talento.'
            : 'Impossibile aggiungere il talento.',
        );
      },
    });
  }

  onTalentAdvancementUpdate(update: TalentAdvancementUpdate) {
    this.talentErrorMessage.set('');

    this.sheetService.updateTalentAdvancement(update).subscribe({
      // nothing on the sheet derives from it: patched locally, no reload
      next: () =>
        this.character.update(
          (character) =>
            character && {
              ...character,
              talents: character.talents.map((t) =>
                t.id === update.specializationId ? { ...t, advancement: update.advancement } : t,
              ),
            },
        ),
      error: () => this.talentErrorMessage.set('Impossibile salvare il grado del talento.'),
    });
  }

  onTalentRemove(specializationId: number) {
    this.talentErrorMessage.set('');

    this.sheetService.removeTalent(specializationId).subscribe({
      // nothing on the sheet derives from it: patched locally, no reload (the add panel
      // reloads the available list each time it opens)
      next: () =>
        this.character.update(
          (character) =>
            character && {
              ...character,
              talents: character.talents.filter((t) => t.id !== specializationId),
            },
        ),
      error: () => this.talentErrorMessage.set('Impossibile rimuovere il talento.'),
    });
  }

  onItemAdd(body: NewItemBody) {
    this.isAddingItem.set(true);
    this.itemErrorMessage.set('');

    this.sheetService.addItem(body).subscribe({
      // nothing on the sheet derives from items: appended locally, no reload
      next: ({ id }) => {
        this.isAddingItem.set(false);
        this.character.update((c) => c && { ...c, items: [...c.items, { id, ...body }] });
      },
      error: (err: HttpErrorResponse) => {
        this.isAddingItem.set(false);
        this.itemErrorMessage.set(this.itemError(err, "Impossibile aggiungere l'oggetto."));
      },
    });
  }

  onItemUpdate(update: ItemUpdate) {
    this.itemErrorMessage.set('');

    this.sheetService.updateItem(update).subscribe({
      next: () =>
        this.character.update(
          (c) =>
            c && {
              ...c,
              items: c.items.map((item) =>
                item.id === update.id ? { ...item, ...update.changes } : item,
              ),
            },
        ),
      error: (err: HttpErrorResponse) =>
        this.itemErrorMessage.set(this.itemError(err, "Impossibile salvare l'oggetto.")),
    });
  }

  onItemRemove(id: number) {
    this.itemErrorMessage.set('');

    this.sheetService.removeItem(id).subscribe({
      next: () =>
        this.character.update(
          (c) => c && { ...c, items: c.items.filter((item) => item.id !== id) },
        ),
      error: () => this.itemErrorMessage.set("Impossibile rimuovere l'oggetto."),
    });
  }

  private itemError(err: HttpErrorResponse, fallback: string): string {
    return err.status === 409 ? 'Esiste già un oggetto con questo nome.' : fallback;
  }

  onCharacterDelete() {
    this.isDeletingCharacter.set(true);
    this.errorMessage.set('');

    this.sheetService.deleteCharacter().subscribe({
      next: () => {
        this.isDeletingCharacter.set(false);
        this.resetCharacterState();
        // same state as a user without a character: the creation wizard
        this.characterNotFound.set(true);
        this.loadCreationData();
      },
      error: () => {
        this.isDeletingCharacter.set(false);
        this.errorMessage.set('Impossibile eliminare il personaggio.');
      },
    });
  }

  /** Drops everything tied to the deleted character, so the next one starts clean. */
  private resetCharacterState() {
    this.character.set(null);
    this.career.set(null);
    this.creationErrorMessage.set('');
    this.availableAbilities.set(null);
    this.abilityErrorMessage.set('');
    this.characteristicErrorMessage.set('');
    this.statsErrorMessage.set('');
    this.availableTalents.set(null);
    this.talentErrorMessage.set('');
    this.itemErrorMessage.set('');
  }

  /** Reloads the sheet in place, without the loading state of the first load. */
  private refreshSheet(done: () => void, onError: () => void) {
    this.sheetService.getSheet().subscribe({
      next: (character) => {
        this.character.set(character);
        done();
      },
      error: () => {
        onError();
        done();
      },
    });
  }
}
