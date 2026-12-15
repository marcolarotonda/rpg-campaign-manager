// Development only: ng serve forwards each API prefix to its service, as Nginx does in
// production, so the app uses the same relative URLs everywhere.
// The variables are read from the environment of ng serve: the Docker development environment
// sets them to the names of its services; the defaults are for running ng serve on the host.
const { AUTH_URL, LUT_URL, YOUTUBE_STREAM_URL, WARHAMMER_URL } = process.env;

export default {
  '/auth/': { target: AUTH_URL ?? 'http://localhost:3000' },
  '/lut/': { target: LUT_URL ?? 'http://localhost:3001' },
  '/youtube_stream/': { target: YOUTUBE_STREAM_URL ?? 'http://localhost:3002' },
  '/warhammer/': { target: WARHAMMER_URL ?? 'http://localhost:3003' },
};
