export type PlaybackStatus = 'playing' | 'paused' | 'stopped';

/** Shared playback state of youtube-stream-be; `status` is 'stopped' exactly when `videoId` is null. */
export type PlaybackState = {
  videoId: string | null;
  status: PlaybackStatus;
  /** position at `updatedAt`; while playing the elapsed time must be added */
  positionSec: number;
  updatedAt: string;
};

export type PlaybackCommand =
  | { action: 'load'; videoId: string }
  | { action: 'play' }
  | { action: 'pause' }
  | { action: 'seek'; positionSec: number }
  | { action: 'stop' };
