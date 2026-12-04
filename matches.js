const express = require('express');
const { matches } = require('../data/store');
const router = express.Router();

router.get('/', (req, res) => {
  const { status } = req.query;
  const result = status ? matches.filter(m => m.status === status) : matches;
  res.json(result);
});
router.get('/:id', (req, res) => {
  const match = matches.find(m => m.id === req.params.id);
  if (!match) return res.status(404).json({ error: 'Match not found' });
  res.json(match);
});
router.post('/', (req, res) => {
  const { team1, team2, date, time, venue, overs = 20 } = req.body;
  if (!team1 || !team2 || !date || !time || !venue) {
    return res.status(400).json({ error: 'team1, team2, date, time and venue are required' });
  }
  const match = { id: `match-${Date.now()}`, team1, team2, date, time, venue, overs, status: 'upcoming' };
  matches.push(match);
  res.status(201).json(match);
});
router.patch('/:id', (req, res) => {
  const match = matches.find(m => m.id === req.params.id);
  if (!match) return res.status(404).json({ error: 'Match not found' });
  Object.assign(match, req.body, { id: match.id });
  res.json(match);
});
router.delete('/:id', (req, res) => {
  const index = matches.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Match not found' });
  matches.splice(index, 1);
  res.json({ message: 'Match deleted' });
});
module.exports = router;
