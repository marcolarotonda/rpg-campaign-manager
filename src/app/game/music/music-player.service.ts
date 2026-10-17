import { Injectable, signal } from '@angular/core';
import { parseYouTubeVideoId } from './youtube-url';

/** Holds the current track so the player keeps playing while navigating between game pages. */
@Injectable({ providedIn: 'root' })
export class MusicPlayerService {
  videoId = signal<string | null>(null);
  errorMessage = signal('');
  /** The player is shown only on the music page; elsewhere it keeps playing hidden. */
  isMusicPageOpen = signal(false);

  load(url: string) {
    const videoId = parseYouTubeVideoId(url);
    if (!videoId) {
      this.errorMessage.set('Link YouTube non valido.');
      return;
    }

    this.errorMessage.set('');
    this.videoId.set(videoId);
  }

  stop() {
    this.videoId.set(null);
    this.errorMessage.set('');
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
}
