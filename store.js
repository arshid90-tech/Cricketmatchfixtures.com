// Starter in-memory data. Changes reset when the server restarts.
const matches = [
  {
    id: 'match-001',
    team1: 'BSC 11',
    team2: 'YCC',
    date: '2026-12-10',
    time: '10:30',
    venue: 'Add venue',
    status: 'upcoming',
    overs: 30
  }
];

const teams = [
  { id: 'team-001', name: 'BSC 11', shortName: 'BSC' },
  { id: 'team-002', name: 'Youngsters Cricket Club', shortName: 'YCC' }
];

const players = [];
module.exports = { matches, teams, players };
