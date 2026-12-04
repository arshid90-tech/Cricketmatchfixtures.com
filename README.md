# Cricket Match Fixtures — Backend starter

A simple Node.js + Express REST API for matches, teams and players.

## Requirements
- Node.js 18 or newer

## Run locally
1. Open a terminal in this `backend` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env` (optional; defaults work locally).
4. Run `npm start`.
5. Visit `http://localhost:5000/api/health`.

## API endpoints
- `GET /api/health`
- `GET /api/matches` and `GET /api/matches?status=upcoming`
- `GET /api/matches/:id`
- `POST /api/matches`
- `PATCH /api/matches/:id`
- `DELETE /api/matches/:id`
- `GET /api/teams`, `POST /api/teams`
- `GET /api/players`, `GET /api/players?teamId=team-001`, `POST /api/players`

Example match JSON for `POST /api/matches`:
```json
{
  "team1": "BSC 11",
  "team2": "YCC",
  "date": "2026-12-10",
  "time": "10:30",
  "venue": "Your ground name",
  "overs": 30
}
```

## Important limitations
This is a starter API, not a production-ready admin system. It uses in-memory sample data, so changes are lost when the server restarts. The write endpoints are not protected by admin login yet. Before public deployment, add authentication/authorization, persistent database storage, validation, rate limiting, and set `CLIENT_ORIGIN` to your real frontend URL. Live scores require a separate trusted cricket-data provider and API key stored only in server environment variables.
