import { gameConfig } from '@game/game.config';
import { GameName } from '@game/game.types';
import { Environment } from './environment.types';

/** Backend of each game; the active one is picked from the build's game config. */
const gameApiUrls: Partial<Record<GameName, string>> = {
  lut: 'http://localhost:3001/lut/v1',
  warhammer: 'http://localhost:3003/warhammer/v1',
};

export const environment: Environment = {
  production: false,
  authApiUrl: 'http://localhost:3000/auth/v1',
  beApiUrl: gameApiUrls[gameConfig.name] ?? '',
  youtubeStreamApiUrl: 'http://localhost:3002/youtube_stream/v1',
};
