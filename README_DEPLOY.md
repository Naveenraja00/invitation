Deployment notes — Vercel + build-time env injection

Recommended flow

- Frontend: deploy static site to Vercel. Set `API_URL` and `ACCESS_KEY` as Vercel Environment Variables (Production/Preview/Development).
- The repository contains a small inject script `scripts/inject-env.js` that replaces placeholders in `index.html` (`__API_URL__`, `__ACCESS_KEY__`). Run it as part of your build step before the static files are served.

Local test

1. Set env vars and run the inject script:

```powershell
$env:API_URL='https://api.example.com/'; $env:ACCESS_KEY='your-access-key'; node scripts/inject-env.js
```

2. Serve the files (quick test):

```powershell
python -m http.server 8000
# then open http://localhost:8000/index.html
```

CI / Vercel

- In Vercel, set Environment Variables `API_URL` and `ACCESS_KEY`.
- Add a build step (Project > Build & Development Settings) or in your `package.json` scripts run the inject script before the build output is published. Example `vercel-build` script:

```json
{
  "scripts": {
    "vercel-build": "node scripts/inject-env.js && echo Building..."
  }
}
```

Runtime settings alternative

- If you need to change the API URL or key without rebuilding, host a `/api/settings` endpoint on your backend that returns JSON with `apiBase` and `key`. The frontend already contains a small runtime loader which fetches `/api/settings` (see inline script in `index.html`).

Security note

- Never commit production secrets into source control. Use build/hosting environment variable features to inject secrets.
