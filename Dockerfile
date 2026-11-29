# base: all dependencies and the source code
FROM node:24-bookworm-slim AS base
WORKDIR /app
RUN chown node:node /app
USER node
ENV NG_CLI_ANALYTICS=false
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY --chown=node:node . .

# build: production build for one game (warhammer or lut)
FROM base AS build
ARG GAME=warhammer
RUN npm run build:${GAME}

# runtime: static files served by Nginx.
# The app calls the APIs on relative paths (/auth, /warhammer, ...): a reverse proxy
# in front of this container must route them to the services.
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/campaign-manager/browser /usr/share/nginx/html
EXPOSE 80
