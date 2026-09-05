import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { InitiativeItem } from '@game/initiative/initiative.types';
import { environment } from 'src/environments/environment';
import { AddInitiativeItemBody } from './initiative-add.types';

@Injectable({ providedIn: 'root' })
export class InitiativeAddService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  add(body: AddInitiativeItemBody) {
    return this.http.post<InitiativeItem[]>(`${this.apiUrl}/initiative/add`, body);
  }
}
