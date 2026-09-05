import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { InitiativeItem, InitiativeItemUpdate } from './initiative.types';

@Injectable({ providedIn: 'root' })
export class InitiativeService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  getCurrent() {
    return this.http.get<InitiativeItem[]>(`${this.apiUrl}/initiative`);
  }

  calculate() {
    return this.http.post<InitiativeItem[]>(`${this.apiUrl}/initiative`, null);
  }

  delete() {
    return this.http.delete<void>(`${this.apiUrl}/initiative`);
  }

  updateOrder(id: number, order: number) {
    return this.http.patch<void>(`${this.apiUrl}/initiative/${id}`, { order });
  }

  update(id: number, changes: InitiativeItemUpdate) {
    return this.http.patch<void>(`${this.apiUrl}/initiative/${id}`, changes);
  }
}
