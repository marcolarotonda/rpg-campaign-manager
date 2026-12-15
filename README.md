# rpg-campaign-manager

[![CI](https://github.com/marcolarotonda/rpg-campaign-manager/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/marcolarotonda/rpg-campaign-manager/actions/workflows/ci.yml)

Frontend of the [RPG Platform](https://github.com/marcolarotonda/rpg-platform): character sheets, initiative tracker, dice roller and
shared music player, for **Warhammer Fantasy Roleplay** and **L'Ultima Torcia**.

Angular 21 (signals, standalone components), Tailwind CSS 4, daisyUI, Vitest.

## One game per build

The app is built for one game at a time: the configurations `game-warhammer` and `game-lut`
of `angular.json` swap the game-specific components (`fileReplacements`: the game config,
the sheet, the dice sidebar, the initiative form). Common code is in `src/app/game/`, the
game-specific code in `src/app/game/warhammer/` and `src/app/game/lut/`.

## Running it

It needs the backends (auth-server, the game's backend, youtube-stream): the whole platform
runs from [rpg-platform](https://github.com/marcolarotonda/rpg-platform) with `dev/start.sh warhammer` (or `lut`), on
http://localhost:4200. See [dev/README.md](https://github.com/marcolarotonda/rpg-platform/blob/main/dev/README.md).

The app calls the services on relative paths (`/auth/v1`, `/warhammer/v1`...): in development
`ng serve` proxies them (`proxy.conf.mjs`; by default to `localhost:3000-3003`, or to
`AUTH_URL`, `LUT_URL`, `YOUTUBE_STREAM_URL` and `WARHAMMER_URL`), in production a reverse proxy.

## Commands

| Command                                        |                                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `ng serve`                                     | development server, Warhammer (default); `--configuration game-lut-dev` for L'Ultima Torcia |
| `npm run build:warhammer`, `npm run build:lut` | production build in `dist/campaign-manager/browser/` (a plain `ng build` selects no game)   |
| `ng test`                                      | unit tests (Vitest)                                                                         |
| `npm run lint`, `npm run format`               |                                                                                             |

## Image

The CI publishes `ghcr.io/marcolarotonda/rpg-frontend-warhammer` and `rpg-frontend-lut` on
every push to `main` (tags `latest` and `sha-<commit>`): the static build served by Nginx.
Deploy: [prod/README.md](https://github.com/marcolarotonda/rpg-platform/blob/main/prod/README.md).
