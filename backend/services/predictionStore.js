import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '../data');
const STORE_PATH = join(DATA_DIR, 'predictions.json');

function load() {
  if (!existsSync(STORE_PATH)) return { predictions: [] };
  try { return JSON.parse(readFileSync(STORE_PATH, 'utf8')); }
  catch { return { predictions: [] }; }
}

function save(store) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(STORE_PATH, JSON.stringify(store, null, 2));
}

export function savePrediction(data) {
  const store = load();
  const entry = {
    id: `pred_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    result: null,
    correct: null,
    ...data,
  };
  store.predictions.push(entry);
  save(store);
  return entry;
}

export function updateResult(predictionId, actualResult) {
  const store = load();
  const idx = store.predictions.findIndex(p => p.id === predictionId);
  if (idx === -1) return null;

  const pred = store.predictions[idx];
  pred.result = actualResult;
  pred.status = 'resolved';
  pred.resolvedAt = new Date().toISOString();
  pred.correct = evaluate(pred);

  save(store);
  return pred;
}

function evaluate(pred) {
  const { mode, analysis, result } = pred;
  if (!result) return null;

  const { homeGoals, awayGoals } = result;
  const total = homeGoals + awayGoals;
  const winner = homeGoals > awayGoals ? 'HOME_WIN' : awayGoals > homeGoals ? 'AWAY_WIN' : 'DRAW';
  const bttsActual = homeGoals > 0 && awayGoals > 0;

  const out = {};

  if (mode === 'match_result' && analysis?.verdict) {
    out.match_result = analysis.verdict === winner;
  }

  if (mode === 'over_under' && analysis?.bestBet) {
    const parts = analysis.bestBet.split('_'); // e.g. OVER_2.5
    const direction = parts[0]; // OVER | UNDER
    const line = parseFloat(parts.slice(1).join('.')); // 2.5
    const actual = total > line ? 'OVER' : 'UNDER';
    out.over_under = direction === actual;
  }

  if (mode === 'btts' && analysis?.bttsYes !== undefined) {
    out.btts = analysis.bttsYes === bttsActual;
  }

  if (mode === 'clean_sheet' && analysis?.bestBet) {
    const bet = analysis.bestBet;
    if (bet === 'HOME_CLEAN_SHEET') out.clean_sheet = awayGoals === 0;
    else if (bet === 'AWAY_CLEAN_SHEET') out.clean_sheet = homeGoals === 0;
    else if (bet === 'NO_CLEAN_SHEET') out.clean_sheet = homeGoals > 0 && awayGoals > 0;
    else if (bet === 'BOTH_CLEAN_SHEET') out.clean_sheet = homeGoals === 0 && awayGoals === 0;
  }

  if (mode === 'value_bet') {
    const best = analysis?.valueBets?.find(v => v.recommendation === 'STRONG_VALUE' || v.recommendation === 'GOOD_VALUE');
    if (best) {
      if (best.market === 'Home Win') out.value_bet = winner === 'HOME_WIN';
      else if (best.market === 'Away Win') out.value_bet = winner === 'AWAY_WIN';
      else if (best.market === 'Draw') out.value_bet = winner === 'DRAW';
      else if (best.market === 'Over 2.5') out.value_bet = total > 2.5;
      else if (best.market === 'Under 2.5') out.value_bet = total < 2.5;
      else if (best.market === 'BTTS Yes') out.value_bet = bttsActual;
      else if (best.market === 'BTTS No') out.value_bet = !bttsActual;
    }
  }

  // Cross-market stats derived from any mode that includes these
  if (analysis?.overUnder !== undefined) {
    const actual = total > 2.5 ? 'OVER' : 'UNDER';
    out.over_2_5_cross = analysis.overUnder === actual;
  }
  if (analysis?.btts !== undefined) {
    out.btts_cross = analysis.btts === bttsActual;
  }

  return out;
}

export function getSuccessRates() {
  const store = load();
  const all = store.predictions;
  const resolved = all.filter(p => p.status === 'resolved');

  const markets = ['match_result', 'over_under', 'btts', 'clean_sheet', 'value_bet', 'over_2_5_cross', 'btts_cross'];
  const byMarket = {};
  for (const m of markets) byMarket[m] = { total: 0, correct: 0, rate: null };

  const byMode = {};

  for (const pred of resolved) {
    const mode = pred.mode;
    if (!byMode[mode]) byMode[mode] = { total: 0, correct: 0, rate: null };
    byMode[mode].total++;

    if (!pred.correct) continue;
    let modeCorrect = false;

    for (const [market, isCorrect] of Object.entries(pred.correct)) {
      if (byMarket[market]) {
        byMarket[market].total++;
        if (isCorrect) { byMarket[market].correct++; modeCorrect = true; }
      }
    }

    if (modeCorrect) byMode[mode].correct++;
  }

  const calcRate = obj => {
    obj.rate = obj.total > 0 ? parseFloat(((obj.correct / obj.total) * 100).toFixed(1)) : null;
  };
  Object.values(byMarket).forEach(calcRate);
  Object.values(byMode).forEach(calcRate);

  return {
    total: all.length,
    resolved: resolved.length,
    pending: all.filter(p => p.status === 'pending').length,
    byMarket,
    byMode,
  };
}

export function getAllPredictions(limit = 100) {
  const store = load();
  return store.predictions
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit);
}

export function getPredictionById(id) {
  return load().predictions.find(p => p.id === id) || null;
}
