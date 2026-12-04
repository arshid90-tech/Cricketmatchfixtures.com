const express = require('express');
const { players } = require('../data/store');
const router = express.Router();
router.get('/', (req, res) => {
  const result = req.query.teamId ? players.filter(p => p.teamId === req.query.teamId) : players;
  res.json(result);
});
router.post('/', (req, res) => {
  const { name, teamId, role } = req.body;
  if (!name) return res.status(400).json({ error: 'Player name is required' });
  const player = { id: `player-${Date.now()}`, name, teamId: teamId || null, role: role || 'player' };
  players.push(player);
  res.status(201).json(player);
});
module.exports = router;
