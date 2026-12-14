const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const BASE = 'https://cork7.com';
const workerSrc = fs.readFileSync(path.join(ROOT, 'offline-solo-worker.js'), 'utf8');
const match = workerSrc.match(/const pack = (\{[\s\S]*?\});/);
if (!match) throw new Error('pack not found');
const pack = JSON.parse(match[1]);
const entries = pack.entries;
console.log(`Downloading ${entries.length} files (revision ${pack.revision})...`);

const OUT = ROOT;
let done = 0, skipped = 0, failed = [];
const CONCURRENCY = 16;

async function download([urlPath, hash]) {
  const rel = urlPath.replace(/^\//, '');
  const dest = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    skipped++;
    done++;
    return;
  }
  try {
    const res = await fetch(BASE + urlPath, { redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const actual = 'sha256-' + crypto.createHash('sha256').update(buf).digest('base64');
    if (actual !== hash) throw new Error(`hash mismatch: expected ${hash}, got ${actual}`);
    fs.writeFileSync(dest, buf);
    done++;
    if (done % 25 === 0) console.log(`  ${done}/${entries.length}`);
  } catch (e) {
    failed.push([urlPath, String(e.message || e)]);
    done++;
  }
}

async function main() {
  let i = 0;
  async function worker() {
    while (i < entries.length) {
      const item = entries[i++];
      await download(item);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  console.log(`Done: ${done}/${entries.length}, skipped(existing): ${skipped}, failed: ${failed.length}`);
  if (failed.length) {
    fs.writeFileSync(path.join(ROOT, 'download_failures.json'), JSON.stringify(failed, null, 2));
    for (const f of failed.slice(0, 20)) console.log('FAIL', f[0], f[1]);
  }
}
main();
