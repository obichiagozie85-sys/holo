export const teamsDatabase = {
  // Premier League
  "Manchester City": {
    league: "Premier League",
    country: "England",
    stats: {
      currentSeason: {
        played: 34, won: 23, drawn: 7, lost: 4,
        goalsFor: 78, goalsAgainst: 38,
        form: ["W", "W", "D", "W", "W"],
        homeRecord: { played: 17, won: 13, drawn: 3, lost: 1, goalsFor: 43, goalsAgainst: 17 },
        awayRecord: { played: 17, won: 10, drawn: 4, lost: 3, goalsFor: 35, goalsAgainst: 21 },
        xG: 2.31, xGA: 1.12, possession: 63.4,
        shotsPerGame: 17.2, shotsOnTargetPerGame: 6.8,
        cleanSheets: 14, failedToScore: 3,
        avgGoalsScored: 2.29, avgGoalsConceded: 1.12,
        corners: 7.2, fouls: 9.1
      },
      lastSeason: { won: 28, drawn: 5, lost: 5, goalsFor: 94, goalsAgainst: 33, position: 1 },
      h2hRecord: {}
    },
    keyPlayers: ["Erling Haaland", "Kevin De Bruyne", "Phil Foden"],
    injuries: ["Kevin De Bruyne (knee - 60% fit)"],
    manager: "Pep Guardiola",
    tacticalStyle: "High press, possession-based, high defensive line",
    europeanForm: "Champions League QF",
    homeAdvantage: 1.42
  },
  "Arsenal": {
    league: "Premier League",
    country: "England",
    stats: {
      currentSeason: {
        played: 34, won: 22, drawn: 6, lost: 6,
        goalsFor: 75, goalsAgainst: 36,
        form: ["W", "L", "W", "W", "D"],
        homeRecord: { played: 17, won: 13, drawn: 2, lost: 2, goalsFor: 41, goalsAgainst: 16 },
        awayRecord: { played: 17, won: 9, drawn: 4, lost: 4, goalsFor: 34, goalsAgainst: 20 },
        xG: 2.18, xGA: 1.04, possession: 58.2,
        shotsPerGame: 15.8, shotsOnTargetPerGame: 6.1,
        cleanSheets: 13, failedToScore: 4,
        avgGoalsScored: 2.21, avgGoalsConceded: 1.06,
        corners: 6.9, fouls: 10.2
      },
      lastSeason: { won: 26, drawn: 6, lost: 6, goalsFor: 88, goalsAgainst: 43, position: 2 },
    },
    keyPlayers: ["Bukayo Saka", "Martin Odegaard", "Gabriel Martinelli"],
    injuries: [],
    manager: "Mikel Arteta",
    tacticalStyle: "Gegenpressing, structured build-up, compact defense",
    europeanForm: "Champions League R16",
    homeAdvantage: 1.38
  },
  "Liverpool": {
    league: "Premier League",
    country: "England",
    stats: {
      currentSeason: {
        played: 34, won: 24, drawn: 5, lost: 5,
        goalsFor: 82, goalsAgainst: 42,
        form: ["W", "W", "W", "D", "W"],
        homeRecord: { played: 17, won: 14, drawn: 2, lost: 1, goalsFor: 47, goalsAgainst: 20 },
        awayRecord: { played: 17, won: 10, drawn: 3, lost: 4, goalsFor: 35, goalsAgainst: 22 },
        xG: 2.41, xGA: 1.28, possession: 57.1,
        shotsPerGame: 16.9, shotsOnTargetPerGame: 6.5,
        cleanSheets: 12, failedToScore: 3,
        avgGoalsScored: 2.41, avgGoalsConceded: 1.24,
        corners: 7.1, fouls: 11.3
      },
      lastSeason: { won: 19, drawn: 10, lost: 9, goalsFor: 86, goalsAgainst: 41, position: 3 },
    },
    keyPlayers: ["Mohamed Salah", "Virgil van Dijk", "Trent Alexander-Arnold"],
    injuries: ["Darwin Nunez (hamstring)"],
    manager: "Arne Slot",
    tacticalStyle: "High-intensity press, rapid transitions, wing play",
    europeanForm: "Europa League SF",
    homeAdvantage: 1.45
  },
  "Chelsea": {
    league: "Premier League",
    country: "England",
    stats: {
      currentSeason: {
        played: 34, won: 14, drawn: 9, lost: 11,
        goalsFor: 61, goalsAgainst: 55,
        form: ["D", "W", "L", "W", "D"],
        homeRecord: { played: 17, won: 9, drawn: 5, lost: 3, goalsFor: 34, goalsAgainst: 26 },
        awayRecord: { played: 17, won: 5, drawn: 4, lost: 8, goalsFor: 27, goalsAgainst: 29 },
        xG: 1.82, xGA: 1.62, possession: 54.3,
        shotsPerGame: 14.1, shotsOnTargetPerGame: 5.2,
        cleanSheets: 8, failedToScore: 7,
        avgGoalsScored: 1.79, avgGoalsConceded: 1.62,
        corners: 6.1, fouls: 12.1
      },
      lastSeason: { won: 12, drawn: 11, lost: 15, goalsFor: 77, goalsAgainst: 63, position: 6 },
    },
    keyPlayers: ["Cole Palmer", "Nicolas Jackson", "Reece James"],
    injuries: ["Reece James (hamstring)"],
    manager: "Enzo Maresca",
    tacticalStyle: "Possession-based, positional play, high press",
    europeanForm: "Conference League SF",
    homeAdvantage: 1.28
  },
  "Manchester United": {
    league: "Premier League",
    country: "England",
    stats: {
      currentSeason: {
        played: 34, won: 13, drawn: 6, lost: 15,
        goalsFor: 43, goalsAgainst: 54,
        form: ["L", "W", "L", "D", "W"],
        homeRecord: { played: 17, won: 8, drawn: 3, lost: 6, goalsFor: 25, goalsAgainst: 24 },
        awayRecord: { played: 17, won: 5, drawn: 3, lost: 9, goalsFor: 18, goalsAgainst: 30 },
        xG: 1.31, xGA: 1.71, possession: 51.2,
        shotsPerGame: 11.8, shotsOnTargetPerGame: 4.1,
        cleanSheets: 7, failedToScore: 12,
        avgGoalsScored: 1.26, avgGoalsConceded: 1.59,
        corners: 5.4, fouls: 13.2
      },
      lastSeason: { won: 14, drawn: 10, lost: 14, goalsFor: 57, goalsAgainst: 58, position: 8 },
    },
    keyPlayers: ["Bruno Fernandes", "Rasmus Hojlund", "Kobbie Mainoo"],
    injuries: ["Luke Shaw (calf)", "Lisandro Martinez (knee)"],
    manager: "Ruben Amorim",
    tacticalStyle: "3-4-3 press, vertical football, wing-backs",
    europeanForm: "Europa League R16",
    homeAdvantage: 1.21
  },
  "Tottenham": {
    league: "Premier League",
    country: "England",
    stats: {
      currentSeason: {
        played: 34, won: 14, drawn: 7, lost: 13,
        goalsFor: 59, goalsAgainst: 58,
        form: ["W", "D", "L", "W", "L"],
        homeRecord: { played: 17, won: 9, drawn: 4, lost: 4, goalsFor: 33, goalsAgainst: 27 },
        awayRecord: { played: 17, won: 5, drawn: 3, lost: 9, goalsFor: 26, goalsAgainst: 31 },
        xG: 1.74, xGA: 1.71, possession: 52.1,
        shotsPerGame: 13.9, shotsOnTargetPerGame: 5.1,
        cleanSheets: 9, failedToScore: 9,
        avgGoalsScored: 1.74, avgGoalsConceded: 1.71,
        corners: 5.8, fouls: 11.8
      },
      lastSeason: { won: 20, drawn: 6, lost: 12, goalsFor: 74, goalsAgainst: 61, position: 5 },
    },
    keyPlayers: ["Son Heung-min", "Dominic Solanke", "James Maddison"],
    injuries: ["Micky van de Ven (thigh)"],
    manager: "Ange Postecoglou",
    tacticalStyle: "High press, aggressive line, attacking fullbacks",
    europeanForm: "Not in Europe",
    homeAdvantage: 1.31
  },
  // La Liga
  "Real Madrid": {
    league: "La Liga",
    country: "Spain",
    stats: {
      currentSeason: {
        played: 34, won: 25, drawn: 5, lost: 4,
        goalsFor: 87, goalsAgainst: 39,
        form: ["W", "W", "W", "W", "D"],
        homeRecord: { played: 17, won: 14, drawn: 2, lost: 1, goalsFor: 49, goalsAgainst: 18 },
        awayRecord: { played: 17, won: 11, drawn: 3, lost: 3, goalsFor: 38, goalsAgainst: 21 },
        xG: 2.56, xGA: 1.14, possession: 59.3,
        shotsPerGame: 18.1, shotsOnTargetPerGame: 7.2,
        cleanSheets: 15, failedToScore: 2,
        avgGoalsScored: 2.56, avgGoalsConceded: 1.15,
        corners: 7.8, fouls: 9.8
      },
      lastSeason: { won: 29, drawn: 8, lost: 1, goalsFor: 87, goalsAgainst: 26, position: 1 },
    },
    keyPlayers: ["Jude Bellingham", "Vinicius Jr", "Kylian Mbappe"],
    injuries: [],
    manager: "Carlo Ancelotti",
    tacticalStyle: "Counter-attack, versatile, experience-driven",
    europeanForm: "Champions League SF",
    homeAdvantage: 1.52
  },
  "Barcelona": {
    league: "La Liga",
    country: "Spain",
    stats: {
      currentSeason: {
        played: 34, won: 22, drawn: 6, lost: 6,
        goalsFor: 79, goalsAgainst: 44,
        form: ["W", "D", "W", "W", "L"],
        homeRecord: { played: 17, won: 13, drawn: 3, lost: 1, goalsFor: 44, goalsAgainst: 19 },
        awayRecord: { played: 17, won: 9, drawn: 3, lost: 5, goalsFor: 35, goalsAgainst: 25 },
        xG: 2.31, xGA: 1.29, possession: 64.1,
        shotsPerGame: 17.4, shotsOnTargetPerGame: 6.6,
        cleanSheets: 11, failedToScore: 4,
        avgGoalsScored: 2.32, avgGoalsConceded: 1.29,
        corners: 7.3, fouls: 10.4
      },
      lastSeason: { won: 26, drawn: 7, lost: 5, goalsFor: 79, goalsAgainst: 44, position: 2 },
    },
    keyPlayers: ["Lamine Yamal", "Robert Lewandowski", "Pedri"],
    injuries: ["Pedri (thigh - 50% fit)"],
    manager: "Hansi Flick",
    tacticalStyle: "Tiki-taka, high press, positional play",
    europeanForm: "Champions League QF",
    homeAdvantage: 1.44
  },
  "Atletico Madrid": {
    league: "La Liga",
    country: "Spain",
    stats: {
      currentSeason: {
        played: 34, won: 20, drawn: 8, lost: 6,
        goalsFor: 65, goalsAgainst: 38,
        form: ["D", "W", "W", "D", "W"],
        homeRecord: { played: 17, won: 13, drawn: 3, lost: 1, goalsFor: 39, goalsAgainst: 16 },
        awayRecord: { played: 17, won: 7, drawn: 5, lost: 5, goalsFor: 26, goalsAgainst: 22 },
        xG: 1.91, xGA: 1.11, possession: 48.2,
        shotsPerGame: 13.2, shotsOnTargetPerGame: 5.1,
        cleanSheets: 16, failedToScore: 6,
        avgGoalsScored: 1.91, avgGoalsConceded: 1.12,
        corners: 5.2, fouls: 14.3
      },
      lastSeason: { won: 24, drawn: 7, lost: 7, goalsFor: 70, goalsAgainst: 43, position: 4 },
    },
    keyPlayers: ["Antoine Griezmann", "Alvaro Morata", "Jan Oblak"],
    injuries: [],
    manager: "Diego Simeone",
    tacticalStyle: "Low block, counter-attack, defensive solidity",
    europeanForm: "Champions League R16",
    homeAdvantage: 1.41
  },
  // Bundesliga
  "Bayern Munich": {
    league: "Bundesliga",
    country: "Germany",
    stats: {
      currentSeason: {
        played: 32, won: 24, drawn: 4, lost: 4,
        goalsFor: 89, goalsAgainst: 42,
        form: ["W", "W", "W", "W", "W"],
        homeRecord: { played: 16, won: 14, drawn: 1, lost: 1, goalsFor: 51, goalsAgainst: 20 },
        awayRecord: { played: 16, won: 10, drawn: 3, lost: 3, goalsFor: 38, goalsAgainst: 22 },
        xG: 2.78, xGA: 1.31, possession: 61.2,
        shotsPerGame: 19.3, shotsOnTargetPerGame: 7.8,
        cleanSheets: 12, failedToScore: 2,
        avgGoalsScored: 2.78, avgGoalsConceded: 1.31,
        corners: 8.1, fouls: 9.4
      },
      lastSeason: { won: 24, drawn: 6, lost: 4, goalsFor: 92, goalsAgainst: 38, position: 3 },
    },
    keyPlayers: ["Harry Kane", "Jamal Musiala", "Thomas Muller"],
    injuries: ["Manuel Neuer (shoulder - 70% fit)"],
    manager: "Vincent Kompany",
    tacticalStyle: "High press, attacking fullbacks, quick transitions",
    europeanForm: "Champions League SF",
    homeAdvantage: 1.49
  },
  "Borussia Dortmund": {
    league: "Bundesliga",
    country: "Germany",
    stats: {
      currentSeason: {
        played: 32, won: 17, drawn: 7, lost: 8,
        goalsFor: 68, goalsAgainst: 51,
        form: ["W", "L", "W", "D", "W"],
        homeRecord: { played: 16, won: 11, drawn: 3, lost: 2, goalsFor: 39, goalsAgainst: 22 },
        awayRecord: { played: 16, won: 6, drawn: 4, lost: 6, goalsFor: 29, goalsAgainst: 29 },
        xG: 2.12, xGA: 1.59, possession: 53.4,
        shotsPerGame: 15.1, shotsOnTargetPerGame: 5.8,
        cleanSheets: 9, failedToScore: 5,
        avgGoalsScored: 2.13, avgGoalsConceded: 1.59,
        corners: 6.4, fouls: 11.9
      },
      lastSeason: { won: 21, drawn: 8, lost: 5, goalsFor: 83, goalsAgainst: 38, position: 2 },
    },
    keyPlayers: ["Serhou Guirassy", "Julian Brandt", "Nico Schlotterbeck"],
    injuries: [],
    manager: "Niko Kovac",
    tacticalStyle: "Counter-press, direct play, wing attacks",
    europeanForm: "Champions League GS",
    homeAdvantage: 1.39
  },
  // Serie A
  "Inter Milan": {
    league: "Serie A",
    country: "Italy",
    stats: {
      currentSeason: {
        played: 34, won: 23, drawn: 7, lost: 4,
        goalsFor: 74, goalsAgainst: 29,
        form: ["W", "D", "W", "W", "W"],
        homeRecord: { played: 17, won: 13, drawn: 3, lost: 1, goalsFor: 42, goalsAgainst: 12 },
        awayRecord: { played: 17, won: 10, drawn: 4, lost: 3, goalsFor: 32, goalsAgainst: 17 },
        xG: 2.18, xGA: 0.86, possession: 54.1,
        shotsPerGame: 15.8, shotsOnTargetPerGame: 6.1,
        cleanSheets: 18, failedToScore: 3,
        avgGoalsScored: 2.18, avgGoalsConceded: 0.85,
        corners: 6.3, fouls: 11.2
      },
      lastSeason: { won: 29, drawn: 7, lost: 2, goalsFor: 89, goalsAgainst: 22, position: 1 },
    },
    keyPlayers: ["Lautaro Martinez", "Marcus Thuram", "Nicolo Barella"],
    injuries: [],
    manager: "Simone Inzaghi",
    tacticalStyle: "3-5-2 defensive solidity, wing-backs, press triggers",
    europeanForm: "Champions League QF",
    homeAdvantage: 1.43
  },
  "AC Milan": {
    league: "Serie A",
    country: "Italy",
    stats: {
      currentSeason: {
        played: 34, won: 16, drawn: 9, lost: 9,
        goalsFor: 59, goalsAgainst: 48,
        form: ["D", "W", "L", "W", "D"],
        homeRecord: { played: 17, won: 10, drawn: 5, lost: 2, goalsFor: 33, goalsAgainst: 20 },
        awayRecord: { played: 17, won: 6, drawn: 4, lost: 7, goalsFor: 26, goalsAgainst: 28 },
        xG: 1.74, xGA: 1.41, possession: 52.3,
        shotsPerGame: 14.2, shotsOnTargetPerGame: 5.3,
        cleanSheets: 10, failedToScore: 8,
        avgGoalsScored: 1.74, avgGoalsConceded: 1.41,
        corners: 5.9, fouls: 12.4
      },
      lastSeason: { won: 20, drawn: 11, lost: 7, goalsFor: 77, goalsAgainst: 49, position: 2 },
    },
    keyPlayers: ["Rafael Leao", "Christian Pulisic", "Theo Hernandez"],
    injuries: ["Theo Hernandez (ankle)"],
    manager: "Paulo Fonseca",
    tacticalStyle: "4-3-3 pressing, direct attack, fluid movement",
    europeanForm: "Champions League GS",
    homeAdvantage: 1.34
  },
  "Juventus": {
    league: "Serie A",
    country: "Italy",
    stats: {
      currentSeason: {
        played: 34, won: 16, drawn: 10, lost: 8,
        goalsFor: 52, goalsAgainst: 34,
        form: ["D", "D", "W", "W", "D"],
        homeRecord: { played: 17, won: 10, drawn: 5, lost: 2, goalsFor: 30, goalsAgainst: 14 },
        awayRecord: { played: 17, won: 6, drawn: 5, lost: 6, goalsFor: 22, goalsAgainst: 20 },
        xG: 1.53, xGA: 1.01, possession: 55.2,
        shotsPerGame: 13.4, shotsOnTargetPerGame: 4.9,
        cleanSheets: 14, failedToScore: 10,
        avgGoalsScored: 1.53, avgGoalsConceded: 1.00,
        corners: 5.6, fouls: 12.9
      },
      lastSeason: { won: 19, drawn: 7, lost: 12, goalsFor: 51, goalsAgainst: 38, position: 3 },
    },
    keyPlayers: ["Dusan Vlahovic", "Adrien Rabiot", "Federico Chiesa"],
    injuries: ["Federico Chiesa (knee)"],
    manager: "Thiago Motta",
    tacticalStyle: "Defensive discipline, counter-attacks, set pieces",
    europeanForm: "Europa League R16",
    homeAdvantage: 1.36
  },
  // Ligue 1
  "PSG": {
    league: "Ligue 1",
    country: "France",
    stats: {
      currentSeason: {
        played: 34, won: 27, drawn: 4, lost: 3,
        goalsFor: 98, goalsAgainst: 31,
        form: ["W", "W", "W", "W", "W"],
        homeRecord: { played: 17, won: 15, drawn: 1, lost: 1, goalsFor: 55, goalsAgainst: 14 },
        awayRecord: { played: 17, won: 12, drawn: 3, lost: 2, goalsFor: 43, goalsAgainst: 17 },
        xG: 2.88, xGA: 0.91, possession: 62.4,
        shotsPerGame: 20.1, shotsOnTargetPerGame: 8.1,
        cleanSheets: 17, failedToScore: 1,
        avgGoalsScored: 2.88, avgGoalsConceded: 0.91,
        corners: 8.4, fouls: 8.9
      },
      lastSeason: { won: 27, drawn: 5, lost: 6, goalsFor: 89, goalsAgainst: 40, position: 1 },
    },
    keyPlayers: ["Ousmane Dembele", "Bradley Barcola", "Vitinha"],
    injuries: [],
    manager: "Luis Enrique",
    tacticalStyle: "High press, positional play, direct attacking",
    europeanForm: "Champions League SF",
    homeAdvantage: 1.55
  }
};

export const h2hDatabase = {
  "Manchester City_Arsenal": {
    last10: [
      { date: "2024-03-31", home: "Manchester City", away: "Arsenal", homeGoals: 0, awayGoals: 0, competition: "Premier League" },
      { date: "2023-09-22", home: "Arsenal", away: "Manchester City", homeGoals: 1, awayGoals: 0, competition: "Premier League" },
      { date: "2023-04-26", home: "Manchester City", away: "Arsenal", homeGoals: 4, awayGoals: 1, competition: "Premier League" },
      { date: "2022-12-31", home: "Manchester City", away: "Arsenal", homeGoals: 1, awayGoals: 2, competition: "Premier League" },
      { date: "2022-04-01", home: "Arsenal", away: "Manchester City", homeGoals: 2, awayGoals: 2, competition: "Premier League" },
      { date: "2021-08-28", home: "Manchester City", away: "Arsenal", homeGoals: 5, awayGoals: 0, competition: "Premier League" },
      { date: "2021-02-21", home: "Arsenal", away: "Manchester City", homeGoals: 1, awayGoals: 1, competition: "Premier League" },
      { date: "2020-10-17", home: "Manchester City", away: "Arsenal", homeGoals: 1, awayGoals: 0, competition: "Premier League" },
    ],
    homeTeamWins: 3, draws: 3, awayTeamWins: 2,
    avgGoalsPerGame: 1.88
  },
  "Real Madrid_Barcelona": {
    last10: [
      { date: "2024-04-21", home: "Real Madrid", away: "Barcelona", homeGoals: 3, awayGoals: 2, competition: "La Liga" },
      { date: "2024-02-17", home: "Barcelona", away: "Real Madrid", homeGoals: 1, awayGoals: 5, competition: "La Liga" },
      { date: "2023-10-28", home: "Real Madrid", away: "Barcelona", homeGoals: 2, awayGoals: 1, competition: "La Liga" },
      { date: "2023-03-19", home: "Barcelona", away: "Real Madrid", homeGoals: 2, awayGoals: 1, competition: "La Liga" },
      { date: "2022-10-16", home: "Real Madrid", away: "Barcelona", homeGoals: 3, awayGoals: 1, competition: "La Liga" },
      { date: "2022-03-20", home: "Barcelona", away: "Real Madrid", homeGoals: 0, awayGoals: 4, competition: "La Liga" },
    ],
    homeTeamWins: 3, draws: 0, awayTeamWins: 3,
    avgGoalsPerGame: 2.67
  },
  "Liverpool_Manchester United": {
    last10: [
      { date: "2024-04-07", home: "Liverpool", away: "Manchester United", homeGoals: 2, awayGoals: 2, competition: "Premier League" },
      { date: "2024-01-17", home: "Manchester United", away: "Liverpool", homeGoals: 2, awayGoals: 2, competition: "FA Cup" },
      { date: "2023-12-17", home: "Manchester United", away: "Liverpool", homeGoals: 0, awayGoals: 0, competition: "Premier League" },
      { date: "2023-03-05", home: "Liverpool", away: "Manchester United", homeGoals: 7, awayGoals: 0, competition: "Premier League" },
      { date: "2022-08-22", home: "Manchester United", away: "Liverpool", homeGoals: 2, awayGoals: 1, competition: "Premier League" },
      { date: "2022-04-19", home: "Liverpool", away: "Manchester United", homeGoals: 4, awayGoals: 0, competition: "Premier League" },
    ],
    homeTeamWins: 2, draws: 3, awayTeamWins: 1,
    avgGoalsPerGame: 2.33
  }
};

export const leagueAverages = {
  "Premier League": { goalsPerGame: 2.78, homeWinRate: 0.43, drawRate: 0.25, awayWinRate: 0.32 },
  "La Liga": { goalsPerGame: 2.62, homeWinRate: 0.44, drawRate: 0.26, awayWinRate: 0.30 },
  "Bundesliga": { goalsPerGame: 3.18, homeWinRate: 0.41, drawRate: 0.24, awayWinRate: 0.35 },
  "Serie A": { goalsPerGame: 2.61, homeWinRate: 0.43, drawRate: 0.27, awayWinRate: 0.30 },
  "Ligue 1": { goalsPerGame: 2.73, homeWinRate: 0.44, drawRate: 0.25, awayWinRate: 0.31 }
};
