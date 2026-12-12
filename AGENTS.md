# Balathor

## Cursor Cloud specific instructions

### Overview

Balathor is a sprite-based fantasy MMO prototype with two services: an authoritative Node.js game server (WebSocket + HTTP) and a vanilla HTML5 canvas client served by a simple static file server. Both have **zero npm dependencies** — no `npm install` is needed at the root level.

### Running the dev environment

```bash
npm run dev
```

This starts both server (port 8080) and client (port 3000) via `tools/dev.js`. If those ports are busy, the launcher auto-selects free ports and prints the actual URLs.

- Server health: `http://localhost:8080/health`
- Client health: `http://localhost:3000/health`
- Game client UI: `http://localhost:3000`

You can also run them individually with `npm run server` and `npm run client`.

### Testing

- **Smoke test**: `npm run smoke` — starts its own server/client on random ports and exercises the full protocol (auth, character creation, movement, chat, inventory, combat).
- **Play tests**: `npm run test:play` (part of `npm test`, ~3.5 min) — bots play the real protocol (`tests/lib/gameBot.mjs`) and a headless Chrome drives the real client (`tests/lib/browser.mjs`, no npm deps; uses Playwright's cached Chromium, a system Chrome, or `BALATHOR_CHROME`; browser tests skip if none). Files in `tests/play/`: core, worlds (every portal), space (ship, flight, all planets), ocean (boat, sailing, relog at sea), combat, systems (inventory, shops, quests, mounts, waypoints, professions, homes, dungeons, minigames, caravans, chests, chat privacy), robustness (fuzzing, crash regressions, frame abuse, floods), server (idle sleep, 20-player load), browser (UI flow, every world renders in phone and desktop layouts, mobile joystick, windows, chat, monkey runs). Headless Chrome reports no hover, so the client picks its phone layout; pass `desktop: true` to `launchBrowser`/`withGame` to test the desktop layout. Test servers get a moderator via `MOD_ACCOUNTS=testmod:test-mod-password:testmod` so tests can teleport. When you fix a bug, add a test that fails without the fix.
- **Stress test**: `npm run stress -- --url ws://127.0.0.1:8080/ws --clients 100 --duration 60`
- There is no linter or type checker configured (vanilla JS, no TypeScript, no ESLint).

### Gotchas

- The project requires **Node.js >= 22** (uses `node:crypto.subtle`, native `fetch`, etc.).
- Discord: successful **account creation** and **logins** post to a webhook (default URL in `server/src/discordWebhook.js`). Override with **`DISCORD_AUTH_WEBHOOK_URL`** (see root `README.md`).
- **`WORLD_DB_PATH`**: SQLite file for **house ownership**, house chests, and ground loot. Docker: mount **`/app/data`** or deeds do not survive container removal (see root `README.md`).
- **Idle mode**: with no clients connected the simulation clock stops entirely (zero timers); it restarts on the next connection. After `IDLE_RELEASE_MS` (default 5 min) the chunk cache is dropped, and chunk worker threads start on demand and stop after `CHUNK_WORKER_IDLE_MS` (default 60 s) without work. Don't add `setInterval`s or always-on timers to the server; hang periodic work off `simulate()`.
- **Moderators** come only from `MOD_ACCOUNTS` (`user:password[:character]`, comma-separated); never hard-code credentials (the repo is public). Prod reads it from `/root/balathor/.env` as `BALATHOR_MOD_ACCOUNTS`.
- **Message handlers** run behind a guard, but still validate every field: client numbers beyond ±1e9 are dropped before handlers run, and nested objects (`keys`, `view`) can be null or junk.
- Account data is stored in `server/data/accounts.json` (flat JSON file, no external database).
- The Electron desktop client (`client/desktop/`) is optional and targets Windows packaging — skip it in Cloud Agent environments.

### Git workflow

After making substantive code or asset changes, **commit and push** to `origin` (do not leave work only on the local branch). If `git commit` fails with odd options (for example `unknown option trailer`), use `command git` to bypass a broken shell alias.
