import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { CharacterCreation } from './character-creation/character-creation';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { SheetService } from './sheet.service';
import { Character } from './sheet.types';

@Component({
  selector: 'app-sheet',
  imports: [CharacterCreation, OrnateBox],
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
}
