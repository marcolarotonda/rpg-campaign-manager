import { gameConfig } from '@game/game.config';
import { GameName } from '@game/game.types';
import { Environment } from './environment.types';

/** Backend of each game; the active one is picked from the build's game config. */
const gameApiUrls: Partial<Record<GameName, string>> = {
  lut: 'http://old-world-manager.click/lut/v1',
  warhammer: 'http://old-world-manager.click/warhammer/v1',
};

export const environment: Environment = {
  production: true,
  authApiUrl: 'http://old-world-manager.click/auth/v1',
  beApiUrl: gameApiUrls[gameConfig.name] ?? '',
  youtubeStreamApiUrl: 'http://old-world-manager.click/youtube_stream/v1',
};
