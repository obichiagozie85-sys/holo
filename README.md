# FootballIQ — AI-Powered Football Predictions

An intelligent football match prediction platform that analyses historical stats, current season form, head-to-head records, tactical patterns, and squad data — powered by **Claude AI**.

## Features

- **AI Analysis**: Claude AI synthesises all available data into detailed match predictions
- **Win Probability**: Animated circular meters showing Home Win / Draw / Away Win %
- **Current Season Stats**: xG, possession, form, clean sheets, goals scored/conceded
- **Historical Data**: Past season performance and league position comparisons
- **Head-to-Head Records**: Last 10 meetings with individual result breakdowns
- **Injury Reports**: Key player availability impact on match balance
- **Tactical Analysis**: Offensive, defensive, and tactical battleground breakdowns
- **Match Predictions**: Predicted score, confidence level, BTTS, Over/Under
- **15 Teams** across Premier League, La Liga, Bundesliga, Serie A, and Ligue 1

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| AI Engine | Anthropic Claude (claude-opus-4-7) |
| Charts | Recharts, SVG animations |
| Icons | Lucide React |

## Setup

### Prerequisites
- Node.js 18+
- Anthropic API key

### Backend
```bash
cd backend
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/teams` | List all available teams |
| GET | `/api/team/:name` | Detailed team stats |
| POST | `/api/predict` | Generate AI match prediction |

### Predict Request Body
```json
{
  "homeTeam": "Manchester City",
  "awayTeam": "Arsenal"
}
```

## Available Teams

**Premier League**: Manchester City, Arsenal, Liverpool, Chelsea, Manchester United, Tottenham

**La Liga**: Real Madrid, Barcelona, Atletico Madrid

**Bundesliga**: Bayern Munich, Borussia Dortmund

**Serie A**: Inter Milan, AC Milan, Juventus

**Ligue 1**: PSG
