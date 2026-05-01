import React, { useState, useCallback } from "react";
import Header from "./components/Header.jsx";
import TeamSelector from "./components/TeamSelector.jsx";
import FeaturedMatches from "./components/FeaturedMatches.jsx";
import MatchHeader from "./components/MatchHeader.jsx";
import ProbabilityMeter from "./components/ProbabilityMeter.jsx";
import StatsComparison from "./components/StatsComparison.jsx";
import H2HSection from "./components/H2HSection.jsx";
import AnalysisPanel from "./components/AnalysisPanel.jsx";
import LoadingSkeleton from "./components/LoadingSkeleton.jsx";
import { usePrediction } from "./hooks/usePrediction.js";

function Footer() {
  return (
    <footer className="text-center py-8 px-4 mt-12 border-t border-white/5">
      <p className="text-gray-600 text-sm">
        <span className="text-pitch-600 font-semibold">FootballIQ</span> — Predictions powered by Claude AI & statistical analysis
      </p>
      <p className="text-gray-700 text-xs mt-1">
        Data is illustrative. Not financial or betting advice.
      </p>
    </footer>
  );
}

export default function App() {
  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");
  const { prediction, loading, error, predict } = usePrediction();

  const handlePredict = useCallback(() => {
    if (homeTeam && awayTeam) predict(homeTeam, awayTeam);
  }, [homeTeam, awayTeam, predict]);

  const handleFeaturedSelect = useCallback((home, away) => {
    setHomeTeam(home);
    setAwayTeam(away);
    predict(home, away);
  }, [predict]);

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <Header />

        <main className="pb-8">
          <FeaturedMatches onSelect={handleFeaturedSelect} />

          <TeamSelector
            homeTeam={homeTeam}
            awayTeam={awayTeam}
            onHomeChange={setHomeTeam}
            onAwayChange={setAwayTeam}
            onPredict={handlePredict}
            loading={loading}
          />

          {error && (
            <div className="glass-card border border-red-800/40 bg-red-950/20 p-4 mb-6 text-red-400 text-sm flex items-start gap-3">
              <span className="text-red-500 text-xl flex-shrink-0">⚠️</span>
              <div>
                <div className="font-semibold mb-1">Prediction Failed</div>
                <div className="text-red-400/80">{error}</div>
                <div className="text-gray-500 text-xs mt-2">
                  Make sure the backend is running and ANTHROPIC_API_KEY is set.
                </div>
              </div>
            </div>
          )}

          {loading && <LoadingSkeleton />}

          {prediction && !loading && (
            <div className="animate-scaleIn">
              <MatchHeader
                match={prediction.match}
                homeTeamInfo={prediction.homeTeamInfo}
                awayTeamInfo={prediction.awayTeamInfo}
                prediction={prediction.prediction}
              />

              <ProbabilityMeter
                homeTeam={prediction.match.homeTeam}
                awayTeam={prediction.match.awayTeam}
                homeWin={prediction.prediction.homeWinProbability}
                draw={prediction.prediction.drawProbability}
                awayWin={prediction.prediction.awayWinProbability}
                verdict={prediction.prediction.verdict}
              />

              <StatsComparison
                homeTeam={prediction.match.homeTeam}
                awayTeam={prediction.match.awayTeam}
                homeInfo={prediction.homeTeamInfo}
                awayInfo={prediction.awayTeamInfo}
              />

              <H2HSection
                homeTeam={prediction.match.homeTeam}
                awayTeam={prediction.match.awayTeam}
                h2h={prediction.h2h}
              />

              <AnalysisPanel prediction={prediction.prediction} />

              <div className="text-center mt-6 text-xs text-gray-600">
                Analysis generated at {new Date(prediction.generatedAt).toLocaleString()}
              </div>
            </div>
          )}

          {!prediction && !loading && !error && (
            <div className="text-center py-16 text-gray-600">
              <div className="text-6xl mb-4">⚽</div>
              <p className="text-lg font-semibold text-gray-500">Select two teams to begin analysis</p>
              <p className="text-sm mt-2">Or click a featured fixture above</p>
            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
