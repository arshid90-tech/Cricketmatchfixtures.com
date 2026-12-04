const express = require('express');
const { teams } = require('../data/store');
const router = express.Router();
router.get('/', (_req, res) => res.json(teams));
router.post('/', (req, res) => {
  const { name, shortName } = req.body;
  if (!name) return res.status(400).json({ error: 'Team name is required' });
  const team = { id: `team-${Date.now()}`, name, shortName: shortName || name };
  teams.push(team);
  res.status(201).json(team);
});
module.exports = router;
