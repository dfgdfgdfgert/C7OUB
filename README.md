# Cork7 — Offline Mirror

A complete local copy of https://cork7.com, with its original UI untouched.
Built from the site's own `offline-solo-worker.js` asset manifest (revision
`e013774cd6150f3d1ebb`, 482 hash-verified files) plus a real-browser network
capture for music and lazy-loaded chunks.

## Play offline

**Windows:** double-click `START.BAT`. It starts the local server in a
minimized window and opens the game at `http://localhost:8080/`. Double-click
`STOP.BAT` to shut it down. Python 3 must be installed and on PATH.

**Linux / macOS:**

```bash
cd cork7-offline
./start.sh            # or: python3 serve.py 8080
```

Then open **http://127.0.0.1:8080/** in a modern browser with WebGL 2.

The site loads straight into its normal basecamp lobby, exactly like the live
site. Click **Ride**, choose one of the eight parks (Birk, The Yard, Apex,
Shirakumo, Big Air, Forest Line, Aspen Pipe, Bellevue), then **Ride solo**.
Keyboard / controller / touch controls all work as on the live site, and
replays use browser-local storage. All game data is served locally; only
multiplayer/account features need the internet.

## Access from your own computer (over the network)

The server listens on `0.0.0.0`, so from your machine's browser open:

```
http://192.168.218.128:8080/
```

That is this VM's current LAN IP (check again with `hostname -I` if it changes
after a reboot). Keep `start.sh` / `serve.py` running while you play.

If that address does not load:

- **VirtualBox (NAT):** VM Settings → Network → Advanced → Port Forwarding →
  add `Host IP 127.0.0.1`, `Host Port 8080`, `Guest Port 8080`. Then on your
  machine open `http://localhost:8080/`.
- **VMware (NAT):** usually the NAT IP above works directly. If not, switch the
  VM network adapter to **Bridged**, reboot the VM, and use the new IP from
  `hostname -I`.
- Make sure no firewall on the VM blocks TCP port 8080.

To restrict the server to this VM only: `CORK7_HOST=127.0.0.1 ./start.sh`.

## What works offline

- Solo play in all 8 parks, with the full 3D course, rails, jumps and terrain
- Rider model, equipment, grabs, tricks, scoring and replays
- All sound effects (`/sfx/`) and the full 9-track music player (`/music/`)
- The information pages: About, How to play, Download, Credits, Updates, etc.

## What needs the internet (by design)

- Multiplayer rooms, 1v1/2v2, cups, leaderboards and account sign-in
- Cloudflare analytics requests (harmless; can be blocked)

These require the live backend (`live.cork7.com` / Supabase) and cannot run
from a static copy. The game's offline mode bypasses them automatically.

## Files

- `serve.py` — local HTTP server with correct MIME types and byte-range
  support for audio/video. Serves the original UI with no redirects.
- `offline-solo-worker.js` — the site's own asset manifest used to fetch and
  verify every file.
- `download_offline.js` — re-downloads/verifies the manifest files if needed.
- `captured_urls.txt` — extra assets found by capturing a real browser session.
- `offline_entries.txt` — the 482 paths from the offline manifest.

To re-fetch everything from scratch: `node download_offline.js`.

## Size

About 104 MB of assets (3D models, textures, audio, JS/CSS, fonts).
