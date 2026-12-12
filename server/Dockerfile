FROM node:22-alpine

RUN apk upgrade --no-cache \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
        /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack \
        /usr/local/bin/yarn /usr/local/bin/yarnpkg /opt/yarn* /root/.npm

WORKDIR /app

COPY src ./src

RUN mkdir -p /app/data

ENV HOST=0.0.0.0
ENV PORT=8080
ENV WORLD_DB_PATH=/app/data/world.sqlite

VOLUME ["/app/data"]


EXPOSE 8080

HEALTHCHECK --interval=60s --timeout=5s --start-period=20s --retries=3 CMD wget -q -T 3 -O /dev/null "http://127.0.0.1:${PORT:-8080}/health" || exit 1

CMD ["node", "src/index.js"]
