// Checks every service server-side and writes status.json.
// Run by .github/workflows/status.yml every 5 minutes. The TV page uses this
// for sources that block browser requests (Windsor.ai, Marker.io), and as a
// fallback if a live check fails.
import { readFile, writeFile } from 'node:fs/promises';
import { SERVICES, checkService } from '../services.js';

const OUT = new URL('../status.json', import.meta.url);

const services = {};
for (const s of SERVICES) {
  services[s.id] = await checkService(s);
  const r = services[s.id];
  console.log(`${s.name.padEnd(18)} ${r.level.padEnd(12)} ${r.error || ''}`);
}

// Only rewrite the file when a status actually changed, so the repo isn't
// committed to every 5 minutes. (Timestamps alone don't count as a change.)
const strip = (obj) => JSON.stringify(obj, (k, v) => (k === 'checkedAt' || k === 'generatedAt' ? undefined : v));
let previous = null;
try { previous = JSON.parse(await readFile(OUT, 'utf8')); } catch {}

const next = { generatedAt: new Date().toISOString(), services };
if (previous && strip(previous) === strip(next)) {
  console.log('No status changes.');
} else {
  await writeFile(OUT, JSON.stringify(next, null, 2) + '\n');
  console.log('status.json updated.');
}
