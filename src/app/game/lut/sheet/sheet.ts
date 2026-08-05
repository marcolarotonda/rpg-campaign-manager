import { Component, inject, signal } from '@angular/core';
import { SheetService } from './sheet.service';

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

  constructor() {
    this.sheetService.getSheet().subscribe({
      next: (character) => {
        this.character.set(character);
      },
    });
  }
}

export type Character = {
  id: number;
  name: string;
  armor: number;
  maxHealth: number;
  actualHealth: number;
  maxMana: number;
  actualMana: number;
  gold: number;
  race: Race;
  class: Class;
  characteristicValues: CharacteristicValues[];
  classAbilities: ClassAbilities[];
  items: Item[];
};

export type Race = {
  id: number;
  name: string;
  health: number;
  mana: number;
  abilities: RaceAbility[];
};

export type RaceAbility = {
  id: number;
  name: string;
  raceId: number;
  description: string;
};

export type Class = {
  id: number;
  name: string;
  healthModifier: number;
  manaModifier: number;
};

export type CharacteristicValues = {
  id: number;
  characterId: number;
  characteristicId: number;
  modifier: number;
  doubleDice: boolean;
  merit: boolean;
};

export type ClassAbilities = {
  id: number;
  name: string;
  description: string;
  tag: string | null;
};

export type Item = {
  id: number;
  name: string;
  characterId: number;
  description: string | null;
  quantity: number;
  value: number | null;
};
