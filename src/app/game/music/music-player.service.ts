import { HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, EMPTY, Observable, tap } from 'rxjs';
import { AuthService } from '../../auth/auth.service';
import { PlaybackService, STREAM_CONTROL_ROLE } from './playback.service';
import { PlaybackCommand, PlaybackState } from './playback.types';
import { parseYouTubeVideoId } from './youtube-url';

/**
 * Holds the playback state shared by all clients through youtube-stream-be, so every client plays
 * the same track and the player keeps playing while navigating between game pages.
 */
@Injectable({ providedIn: 'root' })
export class MusicPlayerService {
  private authService = inject(AuthService);
  private playbackService = inject(PlaybackService);

  readonly playback = signal<PlaybackState | null>(null);
  readonly videoId = computed(() => this.playback()?.videoId ?? null);
  readonly canControl = computed(
    () => this.authService.isAuthenticated() && this.authService.hasRole(STREAM_CONTROL_ROLE),
  );
  errorMessage = signal('');
  /** The player is shown only on the music page; elsewhere it keeps playing hidden. */
  isMusicPageOpen = signal(false);

  /** Keeps `playback` in sync with the server until unsubscribed. */
  connect(): Observable<PlaybackState> {
    return this.playbackService.connect().pipe(tap((state) => this.applyState(state)));
  }

  load(url: string) {
    const videoId = parseYouTubeVideoId(url);
    if (!videoId) {
      this.errorMessage.set('Link YouTube non valido.');
      return;
    }

    this.errorMessage.set('');
    this.send({ action: 'load', videoId }).subscribe();
  }

  stop() {
    this.errorMessage.set('');
    this.send({ action: 'stop' }).subscribe();
  }

  /**
   * Sends a command and applies the resulting state without waiting for the stream event.
   * Failures are shown in `errorMessage` and complete the observable without emitting.
   */
  send(command: PlaybackCommand): Observable<PlaybackState> {
    return this.playbackService.send(command).pipe(
      tap((state) => this.applyState(state)),
      catchError((err: HttpErrorResponse) => {
        this.errorMessage.set(
          err.status === 403
            ? 'Non hai i permessi per controllare la musica.'
            : 'Impossibile aggiornare la musica.',
        );
        return EMPTY;
      }),
    );
  }

  /** Position the track should be at now, according to the shared state. */
  expectedPositionSec(): number {
    const state = this.playback();
    if (!state) return 0;
    if (state.status !== 'playing') return state.positionSec;

    const elapsedSec = (Date.now() - new Date(state.updatedAt).getTime()) / 1000;
    return state.positionSec + Math.max(0, elapsedSec);
  }

  // Error codes are compared as numbers: the YT.PlayerError enum is type-only and missing at runtime.
  onPlayerError(event: YT.OnErrorEvent) {
    switch (event.data as number) {
      case 5:
        this.errorMessage.set('Impossibile riprodurre il video in questo browser.');
        break;
      case 100:
        this.errorMessage.set('Video non trovato o privato.');
        break;
      case 101:
      case 150:
        this.errorMessage.set(
          "L'autore non consente la riproduzione di questo video fuori da YouTube.",
        );
        break;
      default:
        this.errorMessage.set('Video non valido.');
    }
  }

  /** Stream events and command responses can arrive out of order: keep the newest state. */
  private applyState(state: PlaybackState) {
    const current = this.playback();
    if (current && new Date(state.updatedAt) <= new Date(current.updatedAt)) return;

    if (state.videoId !== current?.videoId) {
      this.errorMessage.set('');
    }
    this.playback.set(state);
  }
}
