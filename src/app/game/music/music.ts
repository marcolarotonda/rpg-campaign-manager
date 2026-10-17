import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { YouTubePlayer } from '@angular/youtube-player';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { parseYouTubeVideoId } from './youtube-url';

@Component({
  selector: 'app-music',
  imports: [OrnateBox, FormsModule, YouTubePlayer],
  templateUrl: './music.html',
  styleUrl: './music.css',
})
export class Music {
  draftUrl = signal('');
  videoId = signal<string | null>(null);
  errorMessage = signal('');

  onLoad() {
    const videoId = parseYouTubeVideoId(this.draftUrl());
    if (!videoId) {
      this.errorMessage.set('Link YouTube non valido.');
      return;
    }

    this.errorMessage.set('');
    this.videoId.set(videoId);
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
