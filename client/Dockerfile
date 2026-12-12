FROM node:22-alpine

RUN apk upgrade --no-cache \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
        /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
        /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn* /root/.npm

WORKDIR /app

COPY assets ./assets
COPY src ./src
COPY vendor ./vendor
COPY dev-server.js index.html styles.css ./

ENV CLIENT_HOST=0.0.0.0
ENV CLIENT_PORT=3000
ENV GAME_SERVER_URL=same-origin

EXPOSE 3000

HEALTHCHECK --interval=60s --timeout=5s --start-period=20s --retries=3 CMD wget -q -T 3 -O /dev/null "http://127.0.0.1:${CLIENT_PORT:-3000}/health" || exit 1

CMD ["node", "dev-server.js"]
