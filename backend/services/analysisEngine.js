import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

export const ANALYSIS_MODES = {
  match_result: {
    label: '1X2 Match Result',
    description: 'Predict the match winner: home win, draw, or away win',
    icon: 'trophy',
    color: 'emerald',
  },
  over_under: {
    label: 'Over/Under Goals',
    description: 'Analyze total goals markets (0.5 through 4.5)',
    icon: 'target',
    color: 'blue',
  },
  btts: {
    label: 'Both Teams to Score',
    description: 'Will both teams find the net?',
    icon: 'zap',
    color: 'amber',
  },
  value_bet: {
    label: 'Value Bet Finder',
    description: 'Find markets where AI probability exceeds bookmaker implied probability',
    icon: 'trending-up',
    color: 'purple',
  },
  asian_handicap: {
    label: 'Asian Handicap',
    description: 'Handicap market analysis and recommendations',
    icon: 'scale',
    color: 'cyan',
  },
  clean_sheet: {
    label: 'Clean Sheet',
    description: 'Will either team keep a clean sheet?',
    icon: 'shield',
    color: 'indigo',
  },
  corners: {
    label: 'Corners Analysis',
    description: 'Total corner kicks and first corner predictions',
    icon: 'layout',
    color: 'orange',
  },
  cards: {
    label: 'Cards Analysis',
    description: 'Yellow and red card market predictions',
    icon: 'square',
    color: 'red',
  },
};

function formatForm(formArr) {
  if (!formArr?.length) return 'No data available';
  return formArr
    .map(m => `${m.home} ${m.homeGoals}-${m.awayGoals} ${m.away} (${m.date})`)
    .join(' | ');
}

function formatH2H(h2hArr) {
  if (!h2hArr?.length) return 'No H2H data available';
  return h2hArr.map(m => `${m.home} ${m.homeGoals}-${m.awayGoals} ${m.away} (${m.date})`).join('\n');
}

function oddsBlock(odds) {
  if (!odds?.h2h) return 'No bookmaker odds available for this fixture.';
  const { h2h, totals } = odds;
  let out = `1X2 (${h2h.bookmaker}): Home ${h2h.home} | Draw ${h2h.draw} | Away ${h2h.away}`;
  const t25 = totals?.['2.5'];
  if (t25) out += `\nOver/Under 2.5 (${t25.bookmaker || ''}): Over ${t25.over} | Under ${t25.under}`;
  const t15 = totals?.['1.5'];
  if (t15) out += `\nOver/Under 1.5: Over ${t15.over} | Under ${t15.under}`;
  const t35 = totals?.['3.5'];
  if (t35) out += `\nOver/Under 3.5: Over ${t35.over} | Under ${t35.under}`;
  return out;
}

function impliedProbBlock(odds) {
  if (!odds?.h2h) return '';
  const { home, draw, away } = odds.h2h;
  const ip = v => v ? `${((1 / v) * 100).toFixed(1)}%` : 'N/A';
  return `Implied probabilities: Home ${ip(home)} | Draw ${ip(draw)} | Away ${ip(away)}`;
}

function buildContext(matchData) {
  const { homeTeam, awayTeam, homeForm, awayForm, h2h, odds, competition } = matchData;
  return `
## MATCH: ${homeTeam.name} vs ${awayTeam.name}
### Competition: ${competition || 'Unknown'}

### ${homeTeam.name} — Recent form (last 10):
${formatForm(homeForm)}

### ${awayTeam.name} — Recent form (last 10):
${formatForm(awayForm)}

### HEAD-TO-HEAD (last 10):
${formatH2H(h2h)}

### BOOKMAKER ODDS:
${oddsBlock(odds)}
${impliedProbBlock(odds)}
`.trim();
}

const PROMPTS = {
  match_result: (ctx, odds) => `${ctx}

You are an elite football analyst. Analyze this match for the 1X2 result market.

Respond ONLY with valid JSON (no markdown, no extra text):
{
  "homeWinProbability": <int 0-100>,
  "drawProbability": <int 0-100>,
  "awayWinProbability": <int 0-100>,
  "verdict": "<HOME_WIN|DRAW|AWAY_WIN>",
  "confidence": <int 1-100>,
  "predictedScore": "<home>-<away>",
  "expectedGoals": <decimal>,
  "overUnder": "<OVER|UNDER>",
  "btts": <true|false>,
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "offensiveAnalysis": "<2-3 sentences>",
  "defensiveAnalysis": "<2-3 sentences>",
  "tacticalBattleground": "<2-3 sentences>",
  "formAnalysis": "<1-2 sentences>",
  "h2hInsight": "<1-2 sentences>",
  "bettingInsight": "<1 sentence>",
  "valueAssessment": "${odds?.h2h ? '<compare your probabilities to bookmaker implied probs, find value>' : 'No odds data for comparison'}",
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  over_under: (ctx, odds) => `${ctx}

You are an elite football analyst specializing in goals markets. Focus on:
- Both teams' scoring rates and defensive records
- Playing styles (high-press vs defensive, tempo)
- H2H average goals per game
- Home/away scoring patterns
- Weather/pitch conditions if mentioned

Respond ONLY with valid JSON:
{
  "expectedGoals": <decimal e.g. 2.4>,
  "homeGoalExpectation": <decimal>,
  "awayGoalExpectation": <decimal>,
  "over05Probability": <int>,
  "over15Probability": <int>,
  "over25Probability": <int>,
  "over35Probability": <int>,
  "over45Probability": <int>,
  "under15Probability": <int>,
  "under25Probability": <int>,
  "under35Probability": <int>,
  "under45Probability": <int>,
  "bestBet": "<OVER_0.5|UNDER_0.5|OVER_1.5|UNDER_1.5|OVER_2.5|UNDER_2.5|OVER_3.5|UNDER_3.5|OVER_4.5|UNDER_4.5>",
  "confidence": <int 1-100>,
  "goalsAnalysis": "<detailed analysis of both teams' scoring tendencies>",
  "h2hGoalsInsight": "<what H2H history says about goals>",
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "valueAssessment": "${odds?.totals ? '<compare your over/under probs to bookmaker odds, identify value>' : 'No odds data'}",
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  btts: (ctx, odds) => `${ctx}

You are an elite football analyst specializing in BTTS (Both Teams to Score) markets. Focus on:
- Each team's frequency of scoring (games where they scored / failed to score)
- Each team's defensive record (clean sheets rate / games where they conceded)
- H2H BTTS rate
- Team motivations and tactical approach

Respond ONLY with valid JSON:
{
  "bttsProbability": <int 0-100>,
  "bttsYes": <true|false>,
  "homeScoreProbability": <int>,
  "awayScoreProbability": <int>,
  "homeCleanSheetProbability": <int>,
  "awayCleanSheetProbability": <int>,
  "homeFailToScoreRisk": "<LOW|MEDIUM|HIGH>",
  "awayFailToScoreRisk": "<LOW|MEDIUM|HIGH>",
  "confidence": <int 1-100>,
  "bttsAnalysis": "<detailed analysis of both teams' scoring and conceding patterns>",
  "homeAttackVsAwayDefense": "<home attack vs away defense matchup>",
  "awayAttackVsHomeDefense": "<away attack vs home defense matchup>",
  "h2hBTTSRate": "<e.g. 6/10 games or N/A>",
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "valueAssessment": "<compare to typical BTTS market odds if available>",
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  value_bet: (ctx, odds) => `${ctx}

You are an expert value betting analyst. Identify where true probability exceeds bookmaker implied probability by a meaningful margin (the "edge").

${odds?.h2h ? `Bookmaker implied probabilities include margin. The raw implied probs above already account for overround.` : 'No bookmaker odds available — estimate fair probabilities and assume typical market margins.'}

Respond ONLY with valid JSON:
{
  "homeWinProbability": <int>,
  "drawProbability": <int>,
  "awayWinProbability": <int>,
  "over25Probability": <int>,
  "under25Probability": <int>,
  "bttsProbability": <int>,
  "valueBets": [
    {
      "market": "<Home Win|Draw|Away Win|Over 2.5|Under 2.5|BTTS Yes|BTTS No>",
      "ourProbability": <int>,
      "bookmakerOdds": <decimal or null>,
      "bookmakerImpliedProb": <int or null>,
      "edge": <decimal percentage e.g. 8.5>,
      "expectedValue": <decimal e.g. 1.12>,
      "recommendation": "<STRONG_VALUE|GOOD_VALUE|SLIGHT_VALUE|NO_VALUE|AVOID>",
      "reasoning": "<specific reasoning>"
    }
  ],
  "bestValueBet": "<describe the single best value opportunity>",
  "kellyFraction": <decimal e.g. 0.04>,
  "confidence": <int 1-100>,
  "overallAssessment": "<overall value assessment for this fixture>",
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  asian_handicap: (ctx) => `${ctx}

You are an expert Asian Handicap betting analyst. Consider team quality differentials, home advantage, current form, and expected goals to recommend handicap markets.

Respond ONLY with valid JSON:
{
  "homeWinProbability": <int>,
  "drawProbability": <int>,
  "awayWinProbability": <int>,
  "expectedGoals": <decimal>,
  "expectedGoalDifference": <decimal positive means home advantage>,
  "recommendedHandicap": "<e.g. Home -0.5 | Away +1.5>",
  "handicaps": {
    "home_minus_1_5": { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" },
    "home_minus_1":   { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" },
    "home_minus_0_5": { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" },
    "level":          { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" },
    "away_plus_0_5":  { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" },
    "away_plus_1":    { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" },
    "away_plus_1_5":  { "probability": <int>, "verdict": "<BACK|SKIP|LAY>" }
  },
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "handicapRationale": "<2-3 sentences explaining the recommended handicap>",
  "confidence": <int 1-100>,
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  clean_sheet: (ctx) => `${ctx}

You are an expert football analyst specializing in clean sheet and defensive markets. Analyze defensive records, attacking threats, and tactical setups.

Respond ONLY with valid JSON:
{
  "homeCleanSheetProbability": <int>,
  "awayCleanSheetProbability": <int>,
  "neitherCleanSheetProbability": <int>,
  "bothCleanSheetProbability": <int>,
  "homeDefenseRating": <int 1-10>,
  "awayDefenseRating": <int 1-10>,
  "homeAttackThreatRating": <int 1-10>,
  "awayAttackThreatRating": <int 1-10>,
  "bestBet": "<HOME_CLEAN_SHEET|AWAY_CLEAN_SHEET|NO_CLEAN_SHEET|BOTH_CLEAN_SHEET>",
  "confidence": <int 1-100>,
  "homeDefensiveAnalysis": "<analysis of home team defense and away team attack threat>",
  "awayDefensiveAnalysis": "<analysis of away team defense and home team attack threat>",
  "h2hCleanSheetInsight": "<clean sheet patterns from H2H data>",
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  corners: (ctx) => `${ctx}

You are an expert football analyst specializing in corner kick markets. Analyze both teams' corner statistics, playing styles (possession-based teams take more corners), and tactical setups.

Respond ONLY with valid JSON:
{
  "expectedTotalCorners": <decimal e.g. 10.5>,
  "homeExpectedCorners": <decimal>,
  "awayExpectedCorners": <decimal>,
  "over75Prob":  <int>,
  "over85Prob":  <int>,
  "over95Prob":  <int>,
  "over105Prob": <int>,
  "over115Prob": <int>,
  "under75Prob":  <int>,
  "under85Prob":  <int>,
  "under95Prob":  <int>,
  "under105Prob": <int>,
  "firstCornerHomeProbability": <int>,
  "firstCornerAwayProbability": <int>,
  "bestBet": "<OVER_7.5|UNDER_7.5|OVER_8.5|UNDER_8.5|OVER_9.5|UNDER_9.5|OVER_10.5|UNDER_10.5|OVER_11.5|UNDER_11.5>",
  "confidence": <int 1-100>,
  "cornersAnalysis": "<analysis of both teams' corner-generating tendencies and defensive shape>",
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,

  cards: (ctx) => `${ctx}

You are an expert football analyst specializing in cards markets. Consider: teams' disciplinary records, referee tendencies, rivalry intensity, league average cards, and tactical fouling styles.

Respond ONLY with valid JSON:
{
  "expectedTotalCards": <decimal e.g. 3.5>,
  "homeExpectedCards": <decimal>,
  "awayExpectedCards": <decimal>,
  "over15Prob": <int>,
  "over25Prob": <int>,
  "over35Prob": <int>,
  "over45Prob": <int>,
  "under15Prob": <int>,
  "under25Prob": <int>,
  "under35Prob": <int>,
  "redCardProbability": <int>,
  "homeFirstCardProbability": <int>,
  "awayFirstCardProbability": <int>,
  "bestBet": "<OVER_1.5|UNDER_1.5|OVER_2.5|UNDER_2.5|OVER_3.5|UNDER_3.5|OVER_4.5|UNDER_4.5>",
  "confidence": <int 1-100>,
  "cardsAnalysis": "<analysis of teams' disciplinary records and referee factor>",
  "rivalryFactor": "<LOW|MEDIUM|HIGH>",
  "keyFactors": ["<factor>", "<factor>", "<factor>"],
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`,
};

export async function runAnalysis(mode, matchData) {
  const modePromptFn = PROMPTS[mode];
  if (!modePromptFn) throw new Error(`Unknown analysis mode: ${mode}`);

  const ctx = buildContext(matchData);
  const prompt = modePromptFn(ctx, matchData.odds);

  const response = await client.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 2000,
    system: 'You are an elite football analytics AI specializing in betting markets. Always respond with valid JSON only — no markdown fences, no extra text. Where probabilities cover all outcomes they must sum to 100.',
    messages: [{ role: 'user', content: prompt }],
  });

  const raw = response.content[0].text.trim();
  const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  return JSON.parse(cleaned);
}
