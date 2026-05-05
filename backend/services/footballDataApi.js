const BASE_URL = 'https://api.football-data.org/v4';

// Simple in-memory cache to respect 10 req/min free-tier limit
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 min

async function cachedFetch(url) {
  const now = Date.now();
  const hit = cache.get(url);
  if (hit && now - hit.ts < CACHE_TTL) return hit.data;

  const key = process.env.FOOTBALL_DATA_API_KEY;
  if (!key) throw new Error('FOOTBALL_DATA_API_KEY not set');

  const res = await fetch(url, { headers: { 'X-Auth-Token': key } });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`football-data.org ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = await res.json();
  cache.set(url, { data, ts: now });
  return data;
}

export function clearCache() { cache.clear(); }

export async function getUpcomingMatches({ competitions = 'PL,PD,BL1,SA,FL1,CL', days = 7 } = {}) {
  const dateFrom = new Date().toISOString().split('T')[0];
  const dateTo = new Date(Date.now() + days * 86_400_000).toISOString().split('T')[0];
  return cachedFetch(
    `${BASE_URL}/matches?competitions=${competitions}&status=SCHEDULED&dateFrom=${dateFrom}&dateTo=${dateTo}`
  );
}

export async function getMatch(matchId) {
  return cachedFetch(`${BASE_URL}/matches/${matchId}`);
}

export async function getH2H(matchId, limit = 10) {
  try {
    return await cachedFetch(`${BASE_URL}/matches/${matchId}/head2head?limit=${limit}`);
  } catch { return null; }
}

export async function getTeamRecentMatches(teamId, limit = 10) {
  return cachedFetch(`${BASE_URL}/teams/${teamId}/matches?status=FINISHED&limit=${limit}`);
}

export async function getFinishedMatchResult(matchId) {
  const data = await getMatch(matchId);
  if (data.status !== 'FINISHED') return null;
  const { home, away } = data.score.fullTime;
  return {
    homeGoals: home,
    awayGoals: away,
    winner: data.score.winner, // HOME_TEAM | AWAY_TEAM | DRAW
    halfTime: data.score.halfTime,
  };
}

// Build structured form array from a team's recent matches response
export function extractForm(matchesData, teamId) {
  if (!matchesData?.matches) return [];
  return matchesData.matches
    .filter(m => m.score?.fullTime?.home !== null)
    .slice(-10)
    .map(m => ({
      home: m.homeTeam.name,
      away: m.awayTeam.name,
      homeGoals: m.score.fullTime.home,
      awayGoals: m.score.fullTime.away,
      date: m.utcDate.split('T')[0],
      isHome: m.homeTeam.id === teamId,
    }));
}
