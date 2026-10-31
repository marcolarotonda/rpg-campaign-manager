import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EventStreamService } from '../../shared/event-stream.service';
import { InitiativeItem } from './initiative.types';

@Injectable({ providedIn: 'root' })
export class InitiativeStreamService {
  private apiUrl = environment.beApiUrl;
  private eventStreamService = inject(EventStreamService);

  connect(): Observable<InitiativeItem[]> {
    return this.eventStreamService.connect<InitiativeItem[]>(`${this.apiUrl}/initiative/stream`);
  }
}
