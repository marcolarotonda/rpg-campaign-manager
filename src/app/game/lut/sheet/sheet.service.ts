import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import {
  Character,
  CreateItemBody,
  InsertedItem,
  Message,
  UpdateCharacterField,
  UpdateCharacteristicValueBody,
  UpdateItemBody,
} from './sheet.types';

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
}
