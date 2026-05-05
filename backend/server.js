import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import predictionsRouter from './routes/predictions.js';
import fixturesRouter from './routes/fixtures.js';
import analysisRouter from './routes/analysis.js';
import historyRouter from './routes/history.js';
import { getProviderInfo } from './services/aiProvider.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api', predictionsRouter); // legacy team-picker endpoint
app.use('/api', fixturesRouter);
app.use('/api', analysisRouter);
app.use('/api', historyRouter);

app.get('/health', (_req, res) => {
  const ai = getProviderInfo();
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    ai: { provider: ai.provider, model: ai.model, name: ai.name, configured: ai.configured },
    footballDataApi: !!process.env.FOOTBALL_DATA_API_KEY,
    oddsApi: !!process.env.ODDS_API_KEY,
  });
});

app.listen(PORT, () => {
  const ai = getProviderInfo();
  console.log(`Football Odds Analysis API on http://localhost:${PORT}`);
  console.log(`  AI provider : ${ai.name} (${ai.model}) — ${ai.configured ? 'KEY SET ✓' : `KEY MISSING — set ${ai.keyVar}`}`);
  if (!process.env.FOOTBALL_DATA_API_KEY) console.warn('  football-data.org key not set — live fixtures disabled');
  if (!process.env.ODDS_API_KEY)          console.warn('  Odds API key not set — bookmaker odds disabled');
});
