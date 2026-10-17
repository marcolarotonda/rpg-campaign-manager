import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { MusicPlayerService } from './music-player.service';

@Component({
  selector: 'app-music',
  imports: [OrnateBox, FormsModule],
  templateUrl: './music.html',
  styleUrl: './music.css',
})
export class Music {
  readonly musicPlayerService = inject(MusicPlayerService);

  draftUrl = signal('');

  constructor() {
    this.musicPlayerService.isMusicPageOpen.set(true);
    inject(DestroyRef).onDestroy(() => this.musicPlayerService.isMusicPageOpen.set(false));
  }

  onLoad() {
    this.musicPlayerService.load(this.draftUrl());
  }
}
