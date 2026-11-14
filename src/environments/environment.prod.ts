import { gameConfig } from '@game/game.config';
import { GameName } from '@game/game.types';
import { Environment } from './environment.types';

// Relative URLs: frontend and APIs share the same origin, Nginx proxies each prefix to its backend.

/** Backend of each game; the active one is picked from the build's game config. */
const gameApiUrls: Partial<Record<GameName, string>> = {
  lut: '/lut/v1',
  warhammer: '/warhammer/v1',
};

export const environment: Environment = {
  production: true,
  authApiUrl: '/auth/v1',
  beApiUrl: gameApiUrls[gameConfig.name] ?? '',
  youtubeStreamApiUrl: '/youtube_stream/v1',
};
