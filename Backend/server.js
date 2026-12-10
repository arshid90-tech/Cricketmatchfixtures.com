require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.CRICKETDATA_API_KEY;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;

app.use(cors({ origin: CLIENT_ORIGIN ? CLIENT_ORIGIN.split(',').map(x => x.trim()) : true }));
app.use(express.json({ limit: '100kb' }));

app.get('/', (_req, res) => res.send('CricketMatchFixtures.com API is running.'));
app.get('/api/health', (_req, res) => res.json({ status: 'OK', service: 'CricketMatchFixtures API' }));

async function cricketData(endpoint) {
  if (!API_KEY) throw new Error('CRICKETDATA_API_KEY is not configured in the server environment.');
  const url = new URL(`https://api.cricapi.com/v1/${endpoint}`);
  url.searchParams.set('apikey', API_KEY);
  url.searchParams.set('offset', '0');
  const response = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Cricket data provider returned HTTP ${response.status}.`);
  const payload = await response.json();
  if (payload.status !== 'success') throw new Error(payload.reason || 'Cricket data provider request failed.');
  return payload;
}

app.get('/api/current-matches', async (_req, res) => {
  try { res.json(await cricketData('currentMatches')); }
  catch (e) { res.status(502).json({ status: 'error', message: e.message }); }
});
app.get('/api/live-scores', async (_req, res) => {
  try { res.json(await cricketData('cricScore')); }
  catch (e) { res.status(502).json({ status: 'error', message: e.message }); }
});
app.use((req, res) => res.status(404).json({ error: 'Endpoint not found' }));
app.listen(PORT, '0.0.0.0', () => console.log(`CricketMatchFixtures API listening on ${PORT}`));
