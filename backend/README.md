# Undangan Backend (scaffold)

This is a minimal Express-based backend scaffold intended to support the provided frontend. It uses SQLite for a simple local data store and includes modular routes for easy extension.

Quick start

1. Copy `.env.example` to `.env` and update values.
2. Install dependencies:

```bash
npm install
```

3. Run in development:

```bash
npm run dev
```

Notes for Windows users

- Building native dependencies (e.g., `better-sqlite3`) requires Python and Microsoft Build Tools. If `npm install` fails with `node-gyp` or Python errors, install the following:
	- Install Python 3 (add to PATH).
	- Install "Build Tools for Visual Studio" (with C++ workload).
	- Then run `npm install` again.

Alternatively, run the backend in a Linux environment or Docker where these toolchains are available.

API notes

- Base API path: `/api`
- Auth endpoints: `/api/auth/register`, `/api/auth/login`
- Example protected route: `/api/users/me`

Settings (dynamic invitation content)

- GET `/api/settings` — returns all settings as key → value. Values parsed from JSON when possible. If `DEFAULT_INVITATION` is set in `.env`, it will be merged under the `invitation` key as a fallback.
- POST `/api/settings` — admin-only (requires authenticated user with `role: 'admin'`), body `{ key, value }` to upsert a setting.

Use the `invitation` setting to store dynamic invitation fields (bride, groom, parents, location, address, quotes, etc.). Frontend can `GET /api/settings` to populate the page dynamically.

Creating an admin user (seed)

You can create an admin user with the included seed script. The script reads `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` from the environment. Example:

```bash
cd undangan/backend
npm install
ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD=strongpass ADMIN_NAME=Admin npm run seed
```

This will create or upgrade the user to `role = 'admin'` so you can POST `/api/settings`.

The code is structured with `routes`, `controllers` and `src/db.js` for DB initialization so you can add endpoints easily.
