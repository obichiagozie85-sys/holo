const BASE = 'https://api.the-odds-api.com/v4';

const SPORT_MAP = {
  PL:  'soccer_epl',
  PD:  'soccer_spain_la_liga',
  BL1: 'soccer_germany_bundesliga',
  SA:  'soccer_italy_serie_a',
  FL1: 'soccer_france_ligue_one',
  CL:  'soccer_uefa_champs_league',
  EL:  'soccer_uefa_europa_league',
  PPL: 'soccer_portugal_primeira_liga',
  DED: 'soccer_netherlands_eredivisie',
};

const cache = new Map();
const CACHE_TTL = 10 * 60 * 1000; // 10 min (odds don't change that fast)

async function fetchOdds(sport) {
  const apiKey = process.env.ODDS_API_KEY;
  if (!apiKey) return null;

  const cacheKey = `odds_${sport}`;
  const now = Date.now();
  const hit = cache.get(cacheKey);
  if (hit && now - hit.ts < CACHE_TTL) return hit.data;

  try {
    const url = `${BASE}/sports/${sport}/odds?apiKey=${apiKey}&regions=eu&markets=h2h,totals&oddsFormat=decimal`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    cache.set(cacheKey, { data, ts: now });
    return data;
  } catch {
    return null;
  }
}

function teamNameMatch(apiName, queryName) {
  const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const a = normalize(apiName);
  const b = normalize(queryName);
  return a.includes(b) || b.includes(a) || a.startsWith(b.slice(0, 4)) || b.startsWith(a.slice(0, 4));
}

export async function getMatchOdds(homeTeamName, awayTeamName, competitionCode) {
  const sport = SPORT_MAP[competitionCode];
  if (!sport) return null;

  const events = await fetchOdds(sport);
  if (!events?.length) return null;

  const event = events.find(e =>
    (teamNameMatch(e.home_team, homeTeamName) || teamNameMatch(e.away_team, homeTeamName)) &&
    (teamNameMatch(e.home_team, awayTeamName) || teamNameMatch(e.away_team, awayTeamName))
  );
  if (!event) return null;

  const result = {
    eventId: event.id,
    homeTeam: event.home_team,
    awayTeam: event.away_team,
    commenceTime: event.commence_time,
    h2h: null,
    totals: {},
    bookmakers: [],
  };

  for (const bm of event.bookmakers) {
    result.bookmakers.push(bm.title);
    for (const market of bm.markets) {
      if (market.key === 'h2h' && !result.h2h) {
        result.h2h = {
          bookmaker: bm.title,
          home: market.outcomes.find(o => o.name === event.home_team)?.price ?? null,
          draw: market.outcomes.find(o => o.name === 'Draw')?.price ?? null,
          away: market.outcomes.find(o => o.name === event.away_team)?.price ?? null,
        };
      }
      if (market.key === 'totals') {
        for (const outcome of market.outcomes) {
          const line = String(outcome.point);
          if (!result.totals[line]) result.totals[line] = { bookmaker: bm.title };
          result.totals[line][outcome.name.toLowerCase()] = outcome.price;
        }
      }
    }
  }

  return result;
}

// Convert decimal odds to implied probability (%)
export function impliedProb(decimalOdds) {
  if (!decimalOdds) return null;
  return Math.round((1 / decimalOdds) * 100);
}
