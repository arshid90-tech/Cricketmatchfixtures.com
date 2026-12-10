const API = (window.CMF_CONFIG?.API_BASE_URL || '').replace(/\/$/, '');
const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();
function safe(value, fallback='—') { return value === undefined || value === null || value === '' ? fallback : String(value); }
function getTeams(match) {
  const names = Array.isArray(match.teams) ? match.teams : [];
  if (names.length) return names.join(' vs ');
  const a = match.team1?.name || match.team1 || match.teamInfo?.[0]?.name || 'Team 1';
  const b = match.team2?.name || match.team2 || match.teamInfo?.[1]?.name || 'Team 2';
  return `${a} vs ${b}`;
}
function card(match, live=false) {
  const date = match.dateTimeGMT || match.date || match.dateTime || '';
  const dateText = date ? new Date(date).toLocaleString(undefined,{dateStyle:'medium',timeStyle: date.includes('T') ? 'short' : undefined}) : 'Schedule to be announced';
  const status = match.status || (live ? 'Live' : 'Scheduled');
  const score = Array.isArray(match.score) ? match.score.map(s => `${safe(s.inning)}: ${safe(s.r)}/${safe(s.w)} (${safe(s.o)} ov)`).join('<br>') : '';
  const detail = [match.venue, match.matchType, match.series].filter(Boolean).join(' • ');
  return `<article class="match-card"><div class="match-meta"><span>${dateText}</span><span class="status">${safe(status)}</span></div><div class="teams">${escapeHtml(getTeams(match))}</div>${score ? `<div class="match-detail">${score}</div>` : ''}<div class="match-detail">${escapeHtml(detail || 'Match details will be updated when available.')}</div></article>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function load(endpoint, listId, statusId, live=false) {
  const status = $(statusId), list = $(listId);
  if (!API || API.includes('YOUR-RENDER-SERVICE')) { status.textContent = 'Backend URL not configured. Set API_BASE_URL in frontend/config.js after deploying the Render service.'; list.innerHTML=''; return; }
  status.textContent = 'Loading…';
  try {
    const response = await fetch(`${API}/api/${endpoint}`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || 'Could not load cricket data.');
    const matches = Array.isArray(payload.data) ? payload.data : Array.isArray(payload) ? payload : [];
    list.innerHTML = matches.length ? matches.map(m=>card(m,live)).join('') : '<div class="empty">No match data is available right now.</div>';
    status.textContent = `${matches.length} match${matches.length===1?'':'es'} found`;
  } catch (error) { status.textContent = `Unable to load data: ${error.message}`; list.innerHTML=''; }
}
function refresh(){load('live-scores','live-list','live-status',true);load('current-matches','fixture-list','fixture-status');}
document.querySelectorAll('[data-refresh]').forEach(b=>b.addEventListener('click',refresh));
refresh();
