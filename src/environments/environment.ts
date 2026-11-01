import { Environment } from './environment.types';

export const environment: Environment = {
  production: false,
  authApiUrl: 'http://localhost:3000/auth/v1',
  beApiUrl: 'http://localhost:3001/lut/v1',
  youtubeStreamApiUrl: 'http://localhost:3002/youtube_stream/v1',
};
