// Service list + status adapters. Shared by the TV page (index.html)
// and the scheduled GitHub Action (scripts/fetch-status.mjs).
//
// Every adapter returns:
//   { level, components: [{ name, level }], incidents: [string] }
// level is one of: operational | notice | maintenance | degraded | outage | unknown
//
// `pick`     -> which components to show as columns in the row, as [match, label].
//               `match` is the component name on the vendor's page (exact, or prefix).
//               Any OTHER component that is not operational is appended automatically,
//               so a problem is never hidden just because it wasn't picked.
//               Leave `pick` out to show every component.
// `browser`  -> true: the page checks it live (source allows CORS).
//               false: the source blocks browsers; the GitHub Action checks it every
//               5 minutes and the page reads the result from status.json.

export const SERVICES = [
  { id: 'clickup', name: 'ClickUp', url: 'https://status.clickup.com', browser: true, type: 'statuspage',
    api: 'https://status.clickup.com/api/v2/summary.json',
    pick: [['ClickUp Platform', 'Platform'], ['Tasks'], ['Docs'], ['Chat'], ['Automations'], ['Notifications'], ['Integrations'], ['Public API'], ['Brain']] },

  { id: 'claude', name: 'Claude', url: 'https://status.claude.com', browser: true, type: 'statuspage',
    api: 'https://status.claude.com/api/v2/summary.json',
    pick: [['claude.ai'], ['Claude Console', 'Console'], ['Claude API', 'API'], ['Claude Code', 'Claude Code'], ['Claude Cowork', 'Cowork']] },

  { id: 'google', name: 'Google Workspace', url: 'https://www.google.com/appsstatus/dashboard/', browser: true, type: 'google',
    api: 'https://www.google.com/appsstatus/dashboard/incidents.json',
    products: [['Gmail'], ['Google Drive', 'Drive'], ['Google Docs', 'Docs'], ['Google Sheets', 'Sheets'], ['Google Slides', 'Slides'], ['Google Calendar', 'Calendar'], ['Google Meet', 'Meet'], ['Google Chat', 'Chat']] },

  { id: 'highlevel', name: 'HighLevel', url: 'https://status.gohighlevel.com', browser: true, type: 'betterstack-sections',
    api: 'https://status.gohighlevel.com/index.json',
    pick: [['Contacts'], ['Conversations'], ['Calendars'], ['Opportunities'], ['Payments'], ['Automation'], ['Sites'], ['Reputation'], ['Marketing'], ['Agency']] },

  { id: 'stape', name: 'Stape', url: 'https://status.stape.io', browser: true, type: 'betterstack-pages',
    pages: [
      ['General', 'https://general.status.stape.io/index.json'],
      ['sGTM', 'https://sgtm.status.stape.io/index.json'],
      ['Meta CAPIG', 'https://capig.status.stape.io/index.json'],
      ['Gateways', 'https://gw.status.stape.io/index.json'],
      ['Apps', 'https://apps.status.stape.io/index.json'],
    ] },

  { id: 'github', name: 'GitHub', url: 'https://www.githubstatus.com', browser: true, type: 'statuspage',
    api: 'https://www.githubstatus.com/api/v2/summary.json',
    pick: [['Git Operations', 'Git'], ['API Requests', 'API'], ['Pull Requests'], ['Issues'], ['Actions'], ['Pages'], ['Webhooks'], ['Copilot']] },

  { id: 'vercel', name: 'Vercel', url: 'https://www.vercel-status.com', browser: true, type: 'statuspage',
    api: 'https://www.vercel-status.com/api/v2/summary.json',
    pick: [['Build & Deploy'], ['CDN'], ['Functions'], ['DNS'], ['Domain Registration', 'Domains'], ['TLS Certificates', 'TLS'], ['API'], ['Dashboard']] },

  { id: 'neon', name: 'Neon', url: 'https://neonstatus.com', browser: true, type: 'statusio',
    api: 'https://api.status.io/1.0/status/6878fc85709daa75be6c7e3c',
    pick: [['Database Connectivity', 'Databases'], ['Project/Branch Operations', 'Branch Ops'], ['Console API'], ['Console Frontend', 'Console'], ['Console Login', 'Login'], ['Data API']] },

  { id: 'windsor', name: 'Windsor.ai', url: 'https://status.windsor.ai', browser: false, type: 'statuscake',
    api: 'https://app.statuscake.com/Workfloor/PublicReportHandler.php?PublicID=status.windsor.ai',
    pick: [['windsor.ai', 'Platform'], ['onboard', 'Onboarding']] },

  { id: 'marker', name: 'Marker.io', url: 'https://status.marker.io', browser: false, type: 'hyperping',
    api: 'https://status.marker.io',
    pick: [['Marker.io App', 'App'], ['Widget JS', 'Widget'], ['API'], ['Server-side renderer', 'Renderer'], ['Marker.io Website', 'Website']] },

  { id: 'onepassword', name: '1Password', url: 'https://status.1password.com', browser: true, type: 'statuspage',
    api: 'https://status.1password.com/api/v2/summary.json',
    pick: [['USA/Global', 'US / Global'], ['Canada'], ['Europe'], ['Enterprise']] },

  { id: 'browserbase', name: 'Browserbase', url: 'https://status.browserbase.com', browser: true, type: 'statuspage',
    api: 'https://status.browserbase.com/api/v2/summary.json' },

  // Hosting and infrastructure underneath our client sites
  { id: 'anchor', name: 'Anchor Hosting', url: 'https://anchor.host/status/', browser: false, type: 'anchor',
    api: 'https://anchor.host/status/' },

  { id: 'kinsta', name: 'Kinsta', url: 'https://status.kinsta.com', browser: true, type: 'statuspage',
    api: 'https://status.kinsta.com/api/v2/summary.json',
    pick: [['MyKinsta'], ['Kinsta CDN', 'CDN'], ['Kinsta DNS', 'DNS'], ['Kinsta API', 'API'], ['Cloudflare Integration', 'Cloudflare'], ['Outbound Email System', 'Email'], ['Ashburn, Virginia', 'Ashburn DC']] },

  // Cloudflare's regional groups nearly always read "partial outage" (individual data
  // centers are rerouted constantly), so only its service components count here.
  { id: 'cloudflare', name: 'Cloudflare', url: 'https://www.cloudflarestatus.com', browser: true, type: 'statuspage',
    api: 'https://www.cloudflarestatus.com/api/v2/summary.json',
    scope: 'Cloudflare Sites and Services',
    pick: [['CDN/Cache', 'CDN'], ['Authoritative DNS', 'DNS'], ['SSL Certificate Provisioning', 'SSL'], ['Firewall'], ['Dashboard'], ['API'], ['Workers'], ['Pages'], ['Registrar']] },

  // AWS: US regions + global services only. Other regions (for example the long-running
  // Middle East events) are ignored so they don't keep the row red.
  { id: 'aws', name: 'AWS', url: 'https://health.aws.amazon.com/health/status', browser: false, type: 'aws',
    api: 'https://health.aws.amazon.com/public/currentevents',
    regions: [['us-east-1', 'N. Virginia'], ['us-east-2', 'Ohio'], ['us-west-1', 'N. California'], ['us-west-2', 'Oregon'], ['global', 'Global']] },
];

export const RANK = { operational: 0, unknown: 1, notice: 2, maintenance: 3, degraded: 4, outage: 5 };
export const worst = (levels) => levels.reduce((a, b) => (RANK[b] > RANK[a] ? b : a), 'operational');

async function getJSON(url, timeoutMs = 15000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
async function getText(url, timeoutMs = 15000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// Apply a service's `pick` list to the full component list.
function choose(all, pick) {
  if (!pick) return all;
  const used = new Set();
  const find = (match) =>
    all.find((c) => !used.has(c) && c.name === match) ||
    all.find((c) => !used.has(c) && c.name.toLowerCase().startsWith(match.toLowerCase()));
  const chosen = [];
  for (const [match, label] of pick) {
    const c = find(match);
    if (c) { used.add(c); chosen.push({ name: label || match, level: c.level }); }
  }
  const extras = all.filter((c) => !used.has(c) && RANK[c.level] >= 3).slice(0, 4);
  return [...chosen, ...extras];
}

const BS_LEVEL = { operational: 'operational', degraded: 'degraded', downtime: 'outage', maintenance: 'maintenance' };

const ADAPTERS = {
  // Atlassian Statuspage
  async statuspage(s) {
    const d = await getJSON(s.api);
    const map = { operational: 'operational', degraded_performance: 'degraded', partial_outage: 'outage', major_outage: 'outage', under_maintenance: 'maintenance' };
    // With `scope`, only the children of that component group count (see Cloudflare).
    const group = s.scope && (d.components || []).find((c) => c.group && c.name === s.scope);
    const inScope = (c) => !group || c.group_id === group.id;
    const all = (d.components || [])
      .filter((c) => !/visit .* for more information/i.test(c.name) && inScope(c))
      .sort((a, b) => (a.group_id ? 1 : 0) - (b.group_id ? 1 : 0)) // top-level first
      .map((c) => ({ name: c.name, level: map[c.status] || 'unknown' }));
    const scopedIds = new Set((d.components || []).filter(inScope).map((c) => c.id));
    const touchesScope = (x) => !group || !(x.components || []).length || x.components.some((c) => scopedIds.has(c.id));
    const incidents = [
      ...(d.incidents || []).filter((i) => !['resolved', 'postmortem'].includes(i.status) && touchesScope(i)).map((i) => i.name),
      ...(d.scheduled_maintenances || []).filter((m) => m.status === 'in_progress' && touchesScope(m)).map((m) => `Maintenance: ${m.name}`),
    ];
    const ind = d.status?.indicator;
    let level = group ? 'operational' // scoped: the page-wide indicator includes the noisy parts
      : ind === 'critical' || ind === 'major' ? 'outage' : ind === 'minor' ? 'degraded' : ind === 'maintenance' ? 'maintenance' : 'operational';
    const components = choose(all, s.pick);
    level = worst([level, ...components.map((c) => c.level)]);
    if (level === 'operational' && incidents.length) level = 'degraded';
    return { level, components, incidents };
  },

  // Google Workspace Status Dashboard
  async google(s) {
    const list = await getJSON(s.api);
    const open = list.filter((i) => !i.end);
    const levelFor = (i) => (i.status_impact === 'SERVICE_OUTAGE' ? 'outage' : i.status_impact === 'SERVICE_DISRUPTION' ? 'degraded' : 'notice');
    const components = s.products.map(([product, label]) => {
      const hits = open.filter((i) => (i.affected_products || []).some((p) => p.title === product));
      return { name: label || product, level: hits.length ? worst(hits.map(levelFor)) : 'operational' };
    });
    const wanted = new Set(s.products.map(([p]) => p));
    const incidents = open
      .filter((i) => (i.affected_products || []).some((p) => wanted.has(p.title)))
      .map((i) => (i.external_desc || '').replace(/\*\*[^*]+\*\*/g, '').split('\n').map((x) => x.trim()).find(Boolean) || 'Incident');
    return { level: worst(components.map((c) => c.level)), components, incidents };
  },

  // Better Stack page whose sections are the components (HighLevel)
  async 'betterstack-sections'(s) {
    const d = await getJSON(s.api);
    const inc = d.included || [];
    const sections = inc.filter((r) => r.type === 'status_page_section');
    const resources = inc.filter((r) => r.type === 'status_page_resource');
    const all = sections.map((sec) => {
      const mine = resources.filter((r) => String(r.attributes.status_page_section_id) === String(sec.id));
      return { name: sec.attributes.name, level: mine.length ? worst(mine.map((r) => BS_LEVEL[r.attributes.status] || 'unknown')) : 'operational' };
    });
    const components = choose(all, s.pick);
    const agg = BS_LEVEL[d.data?.attributes?.aggregate_state] || 'unknown';
    const badResources = resources.filter((r) => r.attributes.status !== 'operational').map((r) => r.attributes.public_name);
    return { level: worst([agg, ...components.map((c) => c.level)]), components, incidents: badResources.length ? [`Affected: ${badResources.slice(0, 5).join(', ')}`] : [] };
  },

  // Several Better Stack pages, one component each (Stape)
  async 'betterstack-pages'(s) {
    const components = await Promise.all(s.pages.map(async ([label, url]) => {
      try {
        const d = await getJSON(url);
        return { name: label, level: BS_LEVEL[d.data?.attributes?.aggregate_state] || 'unknown' };
      } catch { return { name: label, level: 'unknown' }; }
    }));
    return { level: worst(components.map((c) => c.level)), components, incidents: [] };
  },

  // status.io (Neon)
  async statusio(s) {
    const r = (await getJSON(s.api)).result || {};
    const lvl = (code) => (code <= 100 ? 'operational' : code === 200 ? 'maintenance' : code === 300 ? 'degraded' : code >= 400 ? 'outage' : 'unknown');
    const all = (r.status || []).map((c) => ({ name: c.name, level: lvl(c.status_code) }));
    const components = choose(all, s.pick);
    const incidents = [...(r.incidents || []).map((i) => i.name), ...(r.maintenance?.active || []).map((m) => `Maintenance: ${m.name}`)];
    return { level: worst([lvl(r.status_overall?.status_code ?? 0), ...components.map((c) => c.level)]), components, incidents };
  },

  // StatusCake public report (Windsor.ai) — server only
  async statuscake(s) {
    const d = await getJSON(s.api);
    const all = (d.TestData || []).map((t) => ({ name: t.Name, level: String(t.Status).toLowerCase() === 'up' ? 'operational' : 'outage' }));
    if (!all.length) throw new Error('no checks found');
    const components = choose(all, s.pick);
    return { level: worst(components.map((c) => c.level)), components, incidents: [] };
  },

  // Hyperping hosted page (Marker.io) — server only; reads the page's embedded data
  async hyperping(s) {
    const html = await getText(s.api);
    const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!m) throw new Error('page data not found');
    const cfg = JSON.parse(m[1]).props?.pageProps?.config || {};
    const lvl = (st) => { st = String(st || '').toLowerCase(); return st === 'up' ? 'operational' : st === 'down' ? 'outage' : st.includes('degrad') || st.includes('partial') ? 'degraded' : st.includes('maint') ? 'maintenance' : 'unknown'; };
    const all = (cfg.sections?.blocks || []).flatMap((b) => b.services || []).map((x) => ({ name: x.name?.en || String(x.name), level: lvl(x.status) }));
    const components = choose(all, s.pick);
    const top = cfg.globals?.topLevelStatus || {};
    const inc = top.incident;
    const title = inc && (inc.title?.en || inc.title || inc.name);
    return { level: worst([lvl(top.status), ...components.map((c) => c.level)]), components, incidents: title ? [String(title)] : [] };
  },
};

// Anchor Hosting's own status page (WordPress; no CORS, server only)
ADAPTERS.anchor = async (s) => {
  const html = await getText(s.api);
  const beacon = (html.match(/status-beacon--([a-z-]+)/) || [])[1] || '';
  const headline = ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const lvl = (k) => (k.includes('operational') ? 'operational' : k.includes('maint') ? 'maintenance' : /major|outage|down|critical/.test(k) ? 'outage' : k ? 'degraded' : 'unknown');
  let level = lvl(beacon);
  if (level === 'unknown' && /all systems operational/i.test(headline)) level = 'operational';
  // Incidents whose newest label isn't "resolved"/"completed" are still open.
  const incidents = [];
  for (const m of html.matchAll(/<article class="status-incident[^"]*">([\s\S]*?)<\/article>/g)) {
    const pill = (m[1].match(/status-pill--([a-z-]+)/) || [])[1] || '';
    if (/resolved|completed|postmortem/.test(pill)) continue;
    const title = ((m[1].match(/status-incident__title[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (title) incidents.push(title);
  }
  if (level === 'operational' && incidents.length) level = 'degraded';
  return { level, components: [{ name: 'Hosted sites', level }], incidents };
};

// AWS Health Dashboard current events (UTF-16 JSON; no CORS, server only)
ADAPTERS.aws = async (s) => {
  const res = await fetch(s.api, { signal: AbortSignal.timeout(15000), cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = new Uint8Array(await res.arrayBuffer());
  const enc = buf[0] === 0xfe && buf[1] === 0xff ? 'utf-16be' : buf[0] === 0xff && buf[1] === 0xfe ? 'utf-16le' : 'utf-8';
  const text = new TextDecoder(enc).decode(buf).replace(/^﻿/, '');
  const events = text.trim() ? JSON.parse(text) : [];
  const lvl = (st) => ({ 1: 'notice', 2: 'degraded', 3: 'outage' }[String(st)] || null);
  const regionOf = (e) => {
    const r = (String(e.arn || '').split(':')[3] || '').toLowerCase();
    return !r || r === 'global' || r === 'aws-global' ? 'global' : r;
  };
  const labels = new Map(s.regions);
  const mine = events.filter((e) => lvl(e.status) && labels.has(regionOf(e)));
  const components = s.regions.map(([code, label]) => {
    const hits = mine.filter((e) => regionOf(e) === code);
    return { name: label, level: hits.length ? worst(hits.map((e) => lvl(e.status))) : 'operational' };
  });
  const incidents = mine.map((e) => `${e.service_name} (${labels.get(regionOf(e))}): ${e.summary}`);
  return { level: worst(components.map((c) => c.level)), components, incidents };
};

export async function checkService(s) {
  try {
    const r = await ADAPTERS[s.type](s);
    return { ...r, checkedAt: new Date().toISOString(), error: null };
  } catch (e) {
    return { level: 'unknown', components: [], incidents: [], checkedAt: new Date().toISOString(), error: String(e.message || e) };
  }
}
