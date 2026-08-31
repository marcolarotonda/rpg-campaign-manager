import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Character, UpdateCharacterField } from './character/character.types';
import {
  AddClassAbilityBody,
  ClassAbilities,
  DeleteClassAbilityBody,
} from './character/abilities/abilities.types';
import {
  CreateItemBody,
  InsertedItem,
  UpdateItemBody,
} from './character/equipment/equipment.types';
import { UpdateCharacteristicValueBody } from './character/characteristics/characteristics.types';
import {
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import { Message } from './sheet.service.types';

@Injectable({ providedIn: 'root' })
export class SheetService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  getSheet() {
    return this.http.get<Character>(`${this.apiUrl}/characters`);
  }

  updateCharacterField(body: UpdateCharacterField) {
    return this.http.patch<Message>(`${this.apiUrl}/characters`, body);
  }

  addItem(body: CreateItemBody) {
    return this.http.post<InsertedItem>(`${this.apiUrl}/items`, body);
  }

  updateItem(itemId: number, body: UpdateItemBody) {
    return this.http.patch<Message>(`${this.apiUrl}/items/${itemId}`, body);
  }

  deleteItem(itemId: number) {
    return this.http.delete<void>(`${this.apiUrl}/items/${itemId}`);
  }

  updateCharacteristicValue(body: UpdateCharacteristicValueBody) {
    return this.http.patch<void>(`${this.apiUrl}/characteristic-values`, body);
  }

  getClassAbilities(classId: number) {
    return this.http.get<ClassAbilities[]>(`${this.apiUrl}/class-abilities`, {
      params: { classId },
    });
  }

  addClassAbility(body: AddClassAbilityBody) {
    return this.http.post<void>(`${this.apiUrl}/character-class-abilities`, body);
  }

  deleteClassAbility(body: DeleteClassAbilityBody) {
    return this.http.delete<void>(`${this.apiUrl}/character-class-abilities`, { body });
  }

  getRaces() {
    return this.http.get<RaceOption[]>(`${this.apiUrl}/races`);
  }

  getClasses() {
    return this.http.get<ClassOption[]>(`${this.apiUrl}/classes`);
  }

  createCharacter(body: CreateCharacterBody) {
    return this.http.post<Message>(`${this.apiUrl}/characters`, body);
  }

  deleteCharacter() {
    return this.http.delete<void>(`${this.apiUrl}/characters`);
  }
}
