export const TEAMS_BY_LEAGUE = {
  "Premier League": [
    "Manchester City",
    "Arsenal",
    "Liverpool",
    "Chelsea",
    "Manchester United",
    "Tottenham",
  ],
  "La Liga": ["Real Madrid", "Barcelona", "Atletico Madrid"],
  "Bundesliga": ["Bayern Munich", "Borussia Dortmund"],
  "Serie A": ["Inter Milan", "AC Milan", "Juventus"],
  "Ligue 1": ["PSG"],
};

export const ALL_TEAMS = Object.values(TEAMS_BY_LEAGUE).flat();

export const LEAGUE_FLAGS = {
  "Premier League": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "La Liga": "🇪🇸",
  "Bundesliga": "🇩🇪",
  "Serie A": "🇮🇹",
  "Ligue 1": "🇫🇷",
};

export const TEAM_COLORS = {
  "Manchester City": { primary: "#6CABDD", secondary: "#1C2C5B" },
  "Arsenal": { primary: "#EF0107", secondary: "#063672" },
  "Liverpool": { primary: "#C8102E", secondary: "#F6EB61" },
  "Chelsea": { primary: "#034694", secondary: "#DBA111" },
  "Manchester United": { primary: "#DA291C", secondary: "#FBE122" },
  "Tottenham": { primary: "#132257", secondary: "#FFFFFF" },
  "Real Madrid": { primary: "#FEBE10", secondary: "#00529F" },
  "Barcelona": { primary: "#A50044", secondary: "#004D98" },
  "Atletico Madrid": { primary: "#CE3524", secondary: "#272E61" },
  "Bayern Munich": { primary: "#DC052D", secondary: "#0066B2" },
  "Borussia Dortmund": { primary: "#FDE100", secondary: "#000000" },
  "Inter Milan": { primary: "#010E80", secondary: "#000000" },
  "AC Milan": { primary: "#FB090B", secondary: "#000000" },
  "Juventus": { primary: "#000000", secondary: "#FFFFFF" },
  "PSG": { primary: "#004170", secondary: "#DA291C" },
};
