import express from "express";
import Anthropic from "@anthropic-ai/sdk";
import { teamsDatabase, h2hDatabase, leagueAverages } from "../data/teamsData.js";

const router = express.Router();
const client = new Anthropic();

function getH2HKey(team1, team2) {
  const key1 = `${team1}_${team2}`;
  const key2 = `${team2}_${team1}`;
  return h2hDatabase[key1] ? { key: key1, reversed: false }
    : h2hDatabase[key2] ? { key: key2, reversed: true }
    : null;
}

function computeFormScore(form) {
  return form.reduce((acc, r) => acc + (r === "W" ? 3 : r === "D" ? 1 : 0), 0);
}

function computeBaseOdds(homeTeam, awayTeam) {
  const h = homeTeam.stats.currentSeason;
  const a = awayTeam.stats.currentSeason;

  const homeStrength = (h.won / h.played) * 100 + computeFormScore(h.form) * 2 + h.xG * 5;
  const awayStrength = (a.won / a.played) * 100 + computeFormScore(a.form) * 2 + a.xG * 5;

  const homePower = homeStrength * homeTeam.homeAdvantage;
  const awayPower = awayStrength;
  const total = homePower + awayPower;

  let homeWin = (homePower / total) * 0.85;
  let awayWin = (awayPower / total) * 0.75;
  let draw = 1 - homeWin - awayWin;

  // Normalize
  const sum = homeWin + draw + awayWin;
  homeWin = Math.round((homeWin / sum) * 100);
  awayWin = Math.round((awayWin / sum) * 100);
  draw = 100 - homeWin - awayWin;

  return { homeWin, draw, awayWin };
}

// GET /api/teams - list all teams
router.get("/teams", (req, res) => {
  const teams = Object.keys(teamsDatabase).map((name) => ({
    name,
    league: teamsDatabase[name].league,
    country: teamsDatabase[name].country,
  }));
  res.json(teams);
});

// GET /api/team/:name - detailed team stats
router.get("/team/:name", (req, res) => {
  const team = teamsDatabase[req.params.name];
  if (!team) return res.status(404).json({ error: "Team not found" });
  res.json({ name: req.params.name, ...team });
});

// POST /api/predict - AI-powered match prediction
router.post("/predict", async (req, res) => {
  const { homeTeam: homeName, awayTeam: awayName } = req.body;

  if (!homeName || !awayName) {
    return res.status(400).json({ error: "homeTeam and awayTeam are required" });
  }

  const homeTeam = teamsDatabase[homeName];
  const awayTeam = teamsDatabase[awayName];

  if (!homeTeam) return res.status(404).json({ error: `Team not found: ${homeName}` });
  if (!awayTeam) return res.status(404).json({ error: `Team not found: ${awayName}` });

  const h2hInfo = getH2HKey(homeName, awayName);
  const h2h = h2hInfo ? h2hDatabase[h2hInfo.key] : null;
  const baseOdds = computeBaseOdds(homeTeam, awayTeam);
  const league = homeTeam.league === awayTeam.league ? homeTeam.league : "International";
  const leagueAvg = leagueAverages[league] || leagueAverages["Premier League"];

  const homeCS = homeTeam.stats.currentSeason;
  const awayCS = awayTeam.stats.currentSeason;

  const prompt = `You are an expert football analyst and data scientist. Analyze this upcoming match and provide a detailed prediction.

## MATCH: ${homeName} vs ${awayName}

### HOME TEAM: ${homeName}
- Manager: ${homeTeam.manager}
- League: ${homeTeam.league}
- Tactical Style: ${homeTeam.tacticalStyle}
- European Form: ${homeTeam.europeanForm}
- Key Players: ${homeTeam.keyPlayers.join(", ")}
- Injury Concerns: ${homeTeam.injuries.length > 0 ? homeTeam.injuries.join(", ") : "None significant"}

**Current Season Stats (${homeCS.played} games):**
- Record: ${homeCS.won}W / ${homeCS.drawn}D / ${homeCS.lost}L
- Goals: ${homeCS.goalsFor} scored / ${homeCS.goalsAgainst} conceded
- Recent Form: ${homeCS.form.join("-")}
- xG: ${homeCS.xG} | xGA: ${homeCS.xGA}
- Possession: ${homeCS.possession}%
- Shots/game: ${homeCS.shotsPerGame} (on target: ${homeCS.shotsOnTargetPerGame})
- Clean Sheets: ${homeCS.cleanSheets} | Failed to Score: ${homeCS.failedToScore}
- Home Record: ${homeCS.homeRecord.won}W/${homeCS.homeRecord.drawn}D/${homeCS.homeRecord.lost}L (${homeCS.homeRecord.goalsFor}:${homeCS.homeRecord.goalsAgainst})
- Home Advantage Factor: ${homeTeam.homeAdvantage}x

**Last Season:** ${homeTeam.stats.lastSeason.won}W/${homeTeam.stats.lastSeason.drawn}D/${homeTeam.stats.lastSeason.lost}L | Pos: ${homeTeam.stats.lastSeason.position || "N/A"}

---

### AWAY TEAM: ${awayName}
- Manager: ${awayTeam.manager}
- League: ${awayTeam.league}
- Tactical Style: ${awayTeam.tacticalStyle}
- European Form: ${awayTeam.europeanForm}
- Key Players: ${awayTeam.keyPlayers.join(", ")}
- Injury Concerns: ${awayTeam.injuries.length > 0 ? awayTeam.injuries.join(", ") : "None significant"}

**Current Season Stats (${awayCS.played} games):**
- Record: ${awayCS.won}W / ${awayCS.drawn}D / ${awayCS.lost}L
- Goals: ${awayCS.goalsFor} scored / ${awayCS.goalsAgainst} conceded
- Recent Form: ${awayCS.form.join("-")}
- xG: ${awayCS.xG} | xGA: ${awayCS.xGA}
- Possession: ${awayCS.possession}%
- Shots/game: ${awayCS.shotsPerGame} (on target: ${awayCS.shotsOnTargetPerGame})
- Clean Sheets: ${awayCS.cleanSheets} | Failed to Score: ${awayCS.failedToScore}
- Away Record: ${awayCS.awayRecord.won}W/${awayCS.awayRecord.drawn}D/${awayCS.awayRecord.lost}L (${awayCS.awayRecord.goalsFor}:${awayCS.awayRecord.goalsAgainst})

**Last Season:** ${awayTeam.stats.lastSeason.won}W/${awayTeam.stats.lastSeason.drawn}D/${awayTeam.stats.lastSeason.lost}L | Pos: ${awayTeam.stats.lastSeason.position || "N/A"}

---

### HEAD-TO-HEAD HISTORY
${h2h
  ? `Last ${h2h.last10.length} meetings:
- ${homeName} wins: ${h2hInfo.reversed ? h2h.awayTeamWins : h2h.homeTeamWins}
- Draws: ${h2h.draws}
- ${awayName} wins: ${h2hInfo.reversed ? h2h.homeTeamWins : h2h.awayTeamWins}
- Avg goals/game: ${h2h.avgGoalsPerGame}
Recent results: ${h2h.last10.slice(0, 4).map(m => `${m.home} ${m.homeGoals}-${m.awayGoals} ${m.away} (${m.date})`).join(", ")}`
  : "No head-to-head data available in database"}

### LEAGUE CONTEXT
- League avg goals/game: ${leagueAvg.goalsPerGame}
- League home win rate: ${(leagueAvg.homeWinRate * 100).toFixed(0)}%

### BASE STATISTICAL PROBABILITY (algorithmic)
- ${homeName} Win: ${baseOdds.homeWin}%
- Draw: ${baseOdds.draw}%
- ${awayName} Win: ${baseOdds.awayWin}%

---

Based on ALL this data, provide your expert AI prediction in this EXACT JSON format (respond with only valid JSON, no markdown):

{
  "homeWinProbability": <integer 0-100>,
  "drawProbability": <integer 0-100>,
  "awayWinProbability": <integer 0-100>,
  "predictedScore": "<home_goals>-<away_goals>",
  "confidence": <integer 1-100>,
  "verdict": "<HOME_WIN|DRAW|AWAY_WIN>",
  "keyFactors": [
    "<factor 1 - specific stat-backed reason>",
    "<factor 2 - specific stat-backed reason>",
    "<factor 3 - specific stat-backed reason>",
    "<factor 4 - specific stat-backed reason>",
    "<factor 5 - specific stat-backed reason>"
  ],
  "offensiveAnalysis": "<2-3 sentences analyzing both teams attack strengths/weaknesses using specific stats>",
  "defensiveAnalysis": "<2-3 sentences analyzing defensive setups and vulnerabilities using specific stats>",
  "tacticalBattleground": "<2-3 sentences on the key tactical matchup that will decide the game>",
  "h2hInsight": "<1-2 sentences on what the head-to-head history suggests>",
  "formAnalysis": "<1-2 sentences on current momentum and form>",
  "injuryImpact": "<1-2 sentences on how injuries affect the balance>",
  "bettingInsight": "<1 sentence on the most value bet based on the analysis>",
  "overUnder": "<OVER|UNDER>",
  "expectedGoals": <decimal e.g. 2.4>,
  "btts": <true|false>,
  "riskLevel": "<LOW|MEDIUM|HIGH>"
}`;

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-7",
      max_tokens: 1500,
      system: "You are an elite football analytics AI. Always respond with valid JSON only, no markdown code blocks, no extra text. Probabilities must sum to 100.",
      messages: [{ role: "user", content: prompt }],
    });

    const raw = response.content[0].text.trim();
    const prediction = JSON.parse(raw);

    // Enforce probabilities sum to 100
    const total = prediction.homeWinProbability + prediction.drawProbability + prediction.awayWinProbability;
    if (Math.abs(total - 100) > 2) {
      const scale = 100 / total;
      prediction.homeWinProbability = Math.round(prediction.homeWinProbability * scale);
      prediction.awayWinProbability = Math.round(prediction.awayWinProbability * scale);
      prediction.drawProbability = 100 - prediction.homeWinProbability - prediction.awayWinProbability;
    }

    res.json({
      match: { homeTeam: homeName, awayTeam: awayName },
      homeTeamInfo: {
        form: homeCS.form,
        record: `${homeCS.won}W/${homeCS.drawn}D/${homeCS.lost}L`,
        goalsFor: homeCS.goalsFor,
        goalsAgainst: homeCS.goalsAgainst,
        xG: homeCS.xG,
        cleanSheets: homeCS.cleanSheets,
        keyPlayers: homeTeam.keyPlayers,
        injuries: homeTeam.injuries,
        manager: homeTeam.manager
      },
      awayTeamInfo: {
        form: awayCS.form,
        record: `${awayCS.won}W/${awayCS.drawn}D/${awayCS.lost}L`,
        goalsFor: awayCS.goalsFor,
        goalsAgainst: awayCS.goalsAgainst,
        xG: awayCS.xG,
        cleanSheets: awayCS.cleanSheets,
        keyPlayers: awayTeam.keyPlayers,
        injuries: awayTeam.injuries,
        manager: awayTeam.manager
      },
      h2h: h2h ? {
        homeWins: h2hInfo.reversed ? h2h.awayTeamWins : h2h.homeTeamWins,
        draws: h2h.draws,
        awayWins: h2hInfo.reversed ? h2h.homeTeamWins : h2h.awayTeamWins,
        recentResults: h2h.last10.slice(0, 5),
        avgGoalsPerGame: h2h.avgGoalsPerGame
      } : null,
      prediction,
      generatedAt: new Date().toISOString()
    });
  } catch (err) {
    console.error("Prediction error:", err);
    res.status(500).json({ error: "Failed to generate prediction", details: err.message });
  }
});

export default router;
