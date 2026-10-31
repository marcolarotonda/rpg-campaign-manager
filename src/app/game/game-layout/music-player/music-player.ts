import { Component, effect, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { YouTubePlayer } from '@angular/youtube-player';
import { MusicPlayerService } from '@game/music/music-player.service';
import { PlaybackState, PlaybackStatus } from '@game/music/playback.types';
import { concatMap, EMPTY, Observable, of } from 'rxjs';

// Player states are compared as numbers: the YT.PlayerState enum is type-only and missing at runtime.
const PLAYING = 1;
const PAUSED = 2;
const BUFFERING = 3;
const CUED = 5;

/** Drift from the shared position tolerated before seeking; covers network and clock skew. */
const SYNC_TOLERANCE_SEC = 2;

type LocalStatus = Exclude<PlaybackStatus, 'stopped'>;

@Component({
  selector: 'app-music-player',
  imports: [YouTubePlayer],
  templateUrl: './music-player.html',
  styleUrl: './music-player.css',
})
export class MusicPlayer {
  readonly musicPlayerService = inject(MusicPlayerService);
  readonly isVisible = this.musicPlayerService.isMusicPageOpen;

  private player = viewChild(YouTubePlayer);
  /**
   * Set on (ready): changing video recreates the iframe and stopping destroys the component, so
   * until the new player is ready the old one must not be touched.
   */
  private readyPlayer: YouTubePlayer | undefined;
  private readyVideoId: string | undefined;
  /** Status the player is moving to because of syncPlayer: that state change is not shared. */
  private pendingStatus: LocalStatus | null = null;

  constructor() {
    this.musicPlayerService.connect().pipe(takeUntilDestroyed()).subscribe();

    effect(() => {
      const state = this.musicPlayerService.playback();
      if (this.isReadyFor(state)) {
        this.syncPlayer(state);
      }
    });
  }

  onReady() {
    this.readyPlayer = this.player();
    this.readyVideoId = this.readyPlayer?.videoId;
    this.pendingStatus = null;
    // the first sync waits for CUED: youtube-player cues the video right after (ready), and a
    // playVideo() sent before the cue completes is discarded
  }

  onStateChange(event: YT.OnStateChangeEvent) {
    const playerState = event.data as number;
    if (playerState === CUED) {
      this.pendingStatus = null;
      this.resync();
      return;
    }
    if (playerState !== PLAYING && playerState !== PAUSED) return;
    const localStatus: LocalStatus = playerState === PLAYING ? 'playing' : 'paused';

    const pendingStatus = this.pendingStatus;
    if (pendingStatus) {
      this.pendingStatus = null;
      // a pause instead of the requested play means autoplay was blocked: wait for the user
      if (!(pendingStatus === 'playing' && localStatus === 'paused')) {
        // e.g. seeking a cued video starts it even when the shared track is paused
        this.resync();
      }
      return;
    }

    if (this.musicPlayerService.canControl()) {
      this.shareLocalChange(localStatus).subscribe();
    } else if (localStatus === 'playing') {
      // listeners can pause locally, but resuming catches up with the others
      this.resync();
    }
  }

  private isReadyFor(state: PlaybackState | null): state is PlaybackState {
    return (
      !!state &&
      !!this.readyPlayer &&
      this.readyPlayer === this.player() &&
      state.videoId === this.readyVideoId
    );
  }

  private resync() {
    const state = this.musicPlayerService.playback();
    if (this.isReadyFor(state)) {
      this.syncPlayer(state);
    }
  }

  private syncPlayer(state: PlaybackState) {
    const player = this.player();
    if (!player || state.status === 'stopped') return;

    const playerState = player.getPlayerState();
    const isStarted =
      playerState === PLAYING || playerState === PAUSED || playerState === BUFFERING;

    const expectedSec = this.musicPlayerService.expectedPositionSec();
    if (Math.abs(player.getCurrentTime() - expectedSec) > SYNC_TOLERANCE_SEC) {
      player.seekTo(expectedSec, true);
      if (!isStarted) {
        // seeking a video that is not started yet makes it play
        this.pendingStatus = 'playing';
        return;
      }
    }

    if (state.status === 'playing' && playerState !== PLAYING && playerState !== BUFFERING) {
      this.pendingStatus = 'playing';
      player.playVideo();
    } else if (
      state.status === 'paused' &&
      (playerState === PLAYING || playerState === BUFFERING)
    ) {
      this.pendingStatus = 'paused';
      player.pauseVideo();
    }
  }

  /** Shares play, pause and seek done with the player controls by a user who controls the music. */
  private shareLocalChange(localStatus: LocalStatus): Observable<unknown> {
    const player = this.player();
    const state = this.musicPlayerService.playback();
    if (!player || !this.isReadyFor(state)) return EMPTY;

    const statusChange$ =
      state.status === localStatus
        ? of(state)
        : this.musicPlayerService.send({ action: localStatus === 'playing' ? 'play' : 'pause' });

    // a seek from the player controls shows up only as a position far from the shared one
    return statusChange$.pipe(
      concatMap(() => {
        const positionSec = player.getCurrentTime();
        const drift = Math.abs(positionSec - this.musicPlayerService.expectedPositionSec());
        return drift > SYNC_TOLERANCE_SEC
          ? this.musicPlayerService.send({ action: 'seek', positionSec })
          : EMPTY;
      }),
    );
  }
}
