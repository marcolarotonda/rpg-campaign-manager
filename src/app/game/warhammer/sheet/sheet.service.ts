import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import { Character, Message } from './sheet.types';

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
