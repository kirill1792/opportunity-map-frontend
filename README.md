# Opportunity Map — Frontend

React + TypeScript frontend for Opportunity Map, a student opportunity catalog
with personalized match scores and explainable recommendations.

Backend: [opportunity-map-backend](https://github.com/kirill1792/opportunity-map-backend).

## Local setup

Requirements: Git, Node.js 24 LTS (with npm), and the backend API running at
`http://127.0.0.1:8000`. Set up PostgreSQL and start the API following the backend
README first.

In a separate terminal:

```bash
git clone https://github.com/kirill1792/opportunity-map-frontend.git
cd opportunity-map-frontend

# Only create .env if it does not already exist.
cp .env.example .env
npm ci
npm run dev -- --port 5173 --strictPort
```

Open <http://localhost:5173/>. The default API address is
`http://127.0.0.1:8000`. Set `VITE_API_BASE_URL` in `.env` if you use a
different backend URL. Restart Vite after changing the environment file.

Use port 5173 because the backend currently allows frontend development
requests from localhost:5173 and 127.0.0.1:5173.

## Account and demo flow

1. Browse the public catalog at `/opportunities`.
2. Go to `/login` and choose **Create an account**. Registration creates the
   account and student profile together. Sign in with a username and password.
3. Edit your profile at `/profile` and open an opportunity to see your match.
4. **Sign out everywhere** on the profile page invalidates all existing sessions.

The client stores a short-lived access token in sessionStorage for the current
tab. Reloading verifies the session through GET /auth/me. When the token expires,
sign in again. The old ID-based login has been removed. See the backend README
for legacy account activation, migrations and administrator role assignment.

Use the backend Swagger UI with an administrator token to add sample opportunities.
This version does not include an administrator dashboard.

## Development checks

```bash
npm test
npm run lint
npm run build
```

The test command runs the API client regression tests with Node's built-in test
runner. The build performs TypeScript checking and writes the production bundle
to `dist/`.

To preview that bundle locally:

```bash
npm run preview -- --port 5173 --strictPort
```

Keep the backend running for API calls during the preview. To stop the dev
server or preview, press Ctrl+C.
