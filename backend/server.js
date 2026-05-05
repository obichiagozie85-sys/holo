import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import predictionsRouter from './routes/predictions.js';
import fixturesRouter from './routes/fixtures.js';
import analysisRouter from './routes/analysis.js';
import historyRouter from './routes/history.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api', predictionsRouter); // legacy team-picker endpoint
app.use('/api', fixturesRouter);
app.use('/api', analysisRouter);
app.use('/api', historyRouter);

app.get('/health', (_req, res) => res.json({
  status: 'ok',
  timestamp: new Date().toISOString(),
  footballDataApi: !!process.env.FOOTBALL_DATA_API_KEY,
  oddsApi: !!process.env.ODDS_API_KEY,
  anthropicApi: !!process.env.ANTHROPIC_API_KEY,
}));

app.listen(PORT, () => {
  console.log(`Football Odds Analysis API on http://localhost:${PORT}`);
  if (!process.env.FOOTBALL_DATA_API_KEY) console.warn('  FOOTBALL_DATA_API_KEY not set — live fixtures disabled');
  if (!process.env.ODDS_API_KEY) console.warn('  ODDS_API_KEY not set — bookmaker odds disabled');
  if (!process.env.ANTHROPIC_API_KEY) console.warn('  ANTHROPIC_API_KEY not set — AI analysis disabled');
});
