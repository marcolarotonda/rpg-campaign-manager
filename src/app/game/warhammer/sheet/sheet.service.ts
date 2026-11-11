import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import {
  AbilityAdvancementUpdate,
  AvailableAbility,
  AvailableTalent,
  Character,
  CharacteristicUpdate,
  ItemUpdate,
  Message,
  NewItemBody,
  TalentAdvancementUpdate,
  UpdateCharacterStatsBody,
} from './sheet.types';

@Injectable({ providedIn: 'root' })
export class SheetService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  getSheet() {
    return this.http.get<Character>(`${this.apiUrl}/characters`);
  }

  createCharacter(body: CreateCharacterBody) {
    return this.http.post<Message>(`${this.apiUrl}/characters`, body);
  }

  getAvailableAbilities() {
    return this.http.get<AvailableAbility[]>(`${this.apiUrl}/characters/abilities/available`);
  }

  addAbility(specializationId: number) {
    return this.http.post<Message>(`${this.apiUrl}/characters/abilities`, { specializationId });
  }

  updateAbilityAdvancement({ specializationId, advancement }: AbilityAdvancementUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/abilities/${specializationId}`, {
      advancement,
    });
  }

  removeAbility(specializationId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/abilities/${specializationId}`);
  }

  getAvailableTalents() {
    return this.http.get<AvailableTalent[]>(`${this.apiUrl}/characters/talents/available`);
  }

  addTalent(specializationId: number) {
    return this.http.post<Message>(`${this.apiUrl}/characters/talents`, { specializationId });
  }

  updateTalentAdvancement({ specializationId, advancement }: TalentAdvancementUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/talents/${specializationId}`, {
      advancement,
    });
  }

  removeTalent(specializationId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/talents/${specializationId}`);
  }

  addItem(body: NewItemBody) {
    return this.http.post<{ id: number }>(`${this.apiUrl}/characters/items`, body);
  }

  updateItem({ id, changes }: ItemUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/items/${id}`, changes);
  }

  removeItem(id: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/items/${id}`);
  }

  deleteCharacter() {
    return this.http.delete<Message>(`${this.apiUrl}/characters`);
  }

  updateStats(body: UpdateCharacterStatsBody) {
    return this.http.patch<Message>(`${this.apiUrl}/characters`, body);
  }

  updateCharacteristic({ characteristicId, ...body }: CharacteristicUpdate) {
    return this.http.patch<Message>(
      `${this.apiUrl}/characters/characteristics/${characteristicId}`,
      body,
    );
  }

  getRaces() {
    return this.http.get<RaceOption[]>(`${this.apiUrl}/character-creation/races`);
  }

  getClasses() {
    return this.http.get<ClassOption[]>(`${this.apiUrl}/character-creation/classes`);
  }

  getCareer(careerId: number) {
    return this.http.get<CareerOption>(`${this.apiUrl}/character-creation/careers/${careerId}`);
  }
}
