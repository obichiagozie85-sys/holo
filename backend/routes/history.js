import express from 'express';
import {
  getAllPredictions,
  getSuccessRates,
  updateResult,
  getPredictionById,
} from '../services/predictionStore.js';
import { getFinishedMatchResult } from '../services/footballDataApi.js';

const router = express.Router();

// GET /api/history?limit=50
router.get('/history', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit || '50'), 200);
  res.json(getAllPredictions(limit));
});

// GET /api/history/stats — success rates per market
router.get('/history/stats', (_req, res) => {
  res.json(getSuccessRates());
});

// GET /api/history/:id
router.get('/history/:id', (req, res) => {
  const pred = getPredictionById(req.params.id);
  if (!pred) return res.status(404).json({ error: 'Prediction not found' });
  res.json(pred);
});

// POST /api/history/:id/resolve — attach real match result
// Body: { matchId? } OR { homeGoals, awayGoals }
router.post('/history/:id/resolve', async (req, res) => {
  const { matchId, homeGoals, awayGoals } = req.body;

  let actualResult;
  if (matchId) {
    try {
      actualResult = await getFinishedMatchResult(matchId);
      if (!actualResult) return res.status(400).json({ error: 'Match not finished yet on football-data.org' });
    } catch (err) {
      return res.status(502).json({ error: 'Failed to fetch result', details: err.message });
    }
  } else if (homeGoals !== undefined && awayGoals !== undefined) {
    const h = parseInt(homeGoals);
    const a = parseInt(awayGoals);
    actualResult = {
      homeGoals: h,
      awayGoals: a,
      winner: h > a ? 'HOME_TEAM' : a > h ? 'AWAY_TEAM' : 'DRAW',
    };
  } else {
    return res.status(400).json({ error: 'Provide matchId or homeGoals + awayGoals' });
  }

  const updated = updateResult(req.params.id, actualResult);
  if (!updated) return res.status(404).json({ error: 'Prediction not found' });
  res.json(updated);
});

export default router;
