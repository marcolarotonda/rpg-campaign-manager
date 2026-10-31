import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { EventStreamService } from '../../shared/event-stream.service';
import { PlaybackCommand, PlaybackState } from './playback.types';

/** auth-server role allowed to control the shared music; listening only requires authentication */
export const STREAM_CONTROL_ROLE = 'youtube-stream-control';

@Injectable({ providedIn: 'root' })
export class PlaybackService {
  private apiUrl = environment.youtubeStreamApiUrl;
  private http = inject(HttpClient);
  private eventStreamService = inject(EventStreamService);

  send(command: PlaybackCommand) {
    return this.http.put<PlaybackState>(`${this.apiUrl}/playback`, command);
  }

  /** Emits the current state on connection, then every change. */
  connect(): Observable<PlaybackState> {
    return this.eventStreamService.connect<PlaybackState>(`${this.apiUrl}/playback/stream`);
  }
}
