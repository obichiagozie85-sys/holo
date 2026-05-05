import express from 'express';
import {
  getMatch,
  getH2H,
  getTeamRecentMatches,
  extractForm,
} from '../services/footballDataApi.js';
import { getMatchOdds } from '../services/oddsApi.js';
import { runAnalysis, ANALYSIS_MODES } from '../services/analysisEngine.js';
import { savePrediction } from '../services/predictionStore.js';

const router = express.Router();

// GET /api/analysis/modes
router.get('/analysis/modes', (_req, res) => {
  res.json(ANALYSIS_MODES);
});

// POST /api/analysis
// Body: { matchId?, homeTeamName?, awayTeamName?, mode?, competition? }
router.post('/analysis', async (req, res) => {
  const {
    matchId,
    homeTeamName,
    awayTeamName,
    mode = 'match_result',
    competition,
  } = req.body;

  if (!matchId && (!homeTeamName || !awayTeamName)) {
    return res.status(400).json({ error: 'Provide matchId or both homeTeamName and awayTeamName' });
  }
  if (!ANALYSIS_MODES[mode]) {
    return res.status(400).json({ error: `Invalid mode: ${mode}`, validModes: Object.keys(ANALYSIS_MODES) });
  }

  try {
    let matchData;

    if (matchId) {
      // Fetch real match data from football-data.org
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

      const odds = await getMatchOdds(
        match.homeTeam?.name || '',
        match.awayTeam?.name || '',
        match.competition?.code || ''
      ).catch(() => null);

      matchData = {
        matchId,
        homeTeam: { id: match.homeTeam?.id, name: match.homeTeam?.name || homeTeamName },
        awayTeam: { id: match.awayTeam?.id, name: match.awayTeam?.name || awayTeamName },
        competition: match.competition?.name || competition,
        matchDate: match.utcDate,
        homeForm,
        awayForm,
        h2h,
        odds,
      };
    } else {
      // Manual team names — no live data, AI analyses from its training knowledge
      const odds = competition
        ? await getMatchOdds(homeTeamName, awayTeamName, competition).catch(() => null)
        : null;

      matchData = {
        matchId: null,
        homeTeam: { name: homeTeamName },
        awayTeam: { name: awayTeamName },
        competition: competition || 'Unknown',
        matchDate: null,
        homeForm: [],
        awayForm: [],
        h2h: [],
        odds,
      };
    }

    const analysis = await runAnalysis(mode, matchData);

    const saved = savePrediction({
      matchId: matchData.matchId,
      homeTeam: matchData.homeTeam.name,
      awayTeam: matchData.awayTeam.name,
      competition: matchData.competition,
      matchDate: matchData.matchDate,
      mode,
      analysis,
      oddsAtPrediction: matchData.odds,
    });

    res.json({
      predictionId: saved.id,
      match: {
        homeTeam: matchData.homeTeam.name,
        awayTeam: matchData.awayTeam.name,
        competition: matchData.competition,
        date: matchData.matchDate,
      },
      mode,
      modeInfo: ANALYSIS_MODES[mode],
      odds: matchData.odds,
      analysis,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Analysis error:', err);
    res.status(500).json({ error: 'Analysis failed', details: err.message });
  }
});

export default router;
