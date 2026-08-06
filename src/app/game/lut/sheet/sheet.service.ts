import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Character } from './sheet.types';

@Injectable({ providedIn: 'root' })
export class SheetService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  getSheet() {
    return this.http.get<Character>(`${this.apiUrl}/characters`);
  }
}
