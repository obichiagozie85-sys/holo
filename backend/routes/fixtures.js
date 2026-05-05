import express from 'express';
import {
  getUpcomingMatches,
  getMatch,
  getH2H,
  getTeamRecentMatches,
  extractForm,
} from '../services/footballDataApi.js';

const router = express.Router();

// GET /api/fixtures?competitions=PL,PD&days=7
router.get('/fixtures', async (req, res) => {
  try {
    const { competitions = 'PL,PD,BL1,SA,FL1,CL', days = '7' } = req.query;
    const data = await getUpcomingMatches({ competitions, days: parseInt(days) });
    res.json(data);
  } catch (err) {
    console.error('Fixtures error:', err.message);
    const noKey = err.message.includes('not set');
    res.status(noKey ? 503 : 502).json({
      error: noKey ? 'FOOTBALL_DATA_API_KEY not configured' : 'Failed to fetch fixtures',
      details: err.message,
    });
  }
});

// GET /api/fixtures/:id — match detail + H2H + team recent form
router.get('/fixtures/:id', async (req, res) => {
  try {
    const matchId = req.params.id;
    const [match, h2hData] = await Promise.all([
      getMatch(matchId),
      getH2H(matchId, 10),
    ]);

    let homeForm = [], awayForm = [];
    if (match.homeTeam?.id && match.awayTeam?.id) {
      const [hf, af] = await Promise.all([
        getTeamRecentMatches(match.homeTeam.id, 10).catch(() => null),
        getTeamRecentMatches(match.awayTeam.id, 10).catch(() => null),
      ]);
      homeForm = extractForm(hf, match.homeTeam.id);
      awayForm = extractForm(af, match.awayTeam.id);
    }

    const h2h = (h2hData?.matches || []).map(m => ({
      home: m.homeTeam.name,
      away: m.awayTeam.name,
      homeGoals: m.score.fullTime.home,
      awayGoals: m.score.fullTime.away,
      date: m.utcDate.split('T')[0],
    }));

    res.json({ match, h2h, homeForm, awayForm });
  } catch (err) {
    console.error('Fixture detail error:', err.message);
    res.status(502).json({ error: 'Failed to fetch match details', details: err.message });
  }
});

export default router;
