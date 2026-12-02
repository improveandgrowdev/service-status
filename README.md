# Service Status

A TV dashboard for the marketing room that shows whether any of the tools we rely on are down.
One row per service, and one cell per component (for example Stape → General, sGTM, Meta CAPIG, Gateways, Apps).

**Live page:** https://improveandgrowdev.github.io/service-status/

## How it works

- `index.html` is the page. It checks each vendor's public status feed **live every 60 seconds**, straight from the browser, and reloads itself every 6 hours.
- Some status pages block browser requests (Windsor.ai, Marker.io, Anchor Hosting, AWS). For those, the GitHub Action in `.github/workflows/status.yml` checks every 5 minutes and commits `status.json`, which the page reads. The same file is also the fallback if a live check fails.
- `services.js` is the single list of services, where each one's status comes from, and which components to show.

| Service | Source |
|---|---|
| ClickUp | status.clickup.com (Statuspage) |
| Claude | status.claude.com (Statuspage) |
| Google Workspace | Google Workspace Status Dashboard |
| HighLevel | status.gohighlevel.com (Better Stack) |
| Stape | status.stape.io (5 Better Stack pages) |
| GitHub | githubstatus.com (Statuspage) |
| Vercel | vercel-status.com (Statuspage) |
| Neon | neonstatus.com (status.io) |
| Windsor.ai | status.windsor.ai (StatusCake, via Action) |
| Marker.io | status.marker.io (Hyperping, via Action) |
| 1Password | status.1password.com (Statuspage) |
| Browserbase | status.browserbase.com (Statuspage) |
| Anchor Hosting | anchor.host/status (read from the page, via Action) |
| Kinsta | status.kinsta.com (Statuspage) |
| Cloudflare | cloudflarestatus.com (Statuspage; service components only, since its regional data-center groups are almost always partly rerouted) |
| AWS | AWS Health Dashboard (US regions + global only, via Action) |

## Editing the list

Open `services.js`:

- **Change which components show:** edit the service's `pick` list. Each entry is `['Name on vendor page', 'Short label']`. Any component that is *not* operational is always added to the row, even if it isn't picked.
- **Add a Statuspage-based service:** most vendors use Atlassian Statuspage. Add an entry with `type: 'statuspage'` and `api: 'https://<their status site>/api/v2/summary.json'`.

## On the TV

Open the live page in the TV's browser (or a Chromecast / Fire TV stick / mini PC) in full screen. It's sized for 1920×1080 landscape and refreshes itself.

## Running locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. To refresh `status.json` by hand: `node scripts/fetch-status.mjs`.

Note: GitHub pauses scheduled workflows in a repo after 60 days with no activity. If the Windsor.ai / Marker.io rows go stale, re-enable the workflow from the Actions tab.
