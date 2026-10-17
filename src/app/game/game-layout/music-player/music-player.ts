import { Component, inject } from '@angular/core';
import { YouTubePlayer } from '@angular/youtube-player';
import { MusicPlayerService } from '@game/music/music-player.service';

@Component({
  selector: 'app-music-player',
  imports: [YouTubePlayer],
  templateUrl: './music-player.html',
  styleUrl: './music-player.css',
})
export class MusicPlayer {
  readonly musicPlayerService = inject(MusicPlayerService);
  readonly isVisible = this.musicPlayerService.isMusicPageOpen;
}
