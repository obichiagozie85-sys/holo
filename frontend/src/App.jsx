import React, { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import FixturesBrowser from './components/FixturesBrowser.jsx';
import AnalysisView from './components/AnalysisView.jsx';
import SuccessRatesDashboard from './components/SuccessRatesDashboard.jsx';

// Legacy predict tab (original team-picker)
import TeamSelector from './components/TeamSelector.jsx';
import FeaturedMatches from './components/FeaturedMatches.jsx';
import MatchHeader from './components/MatchHeader.jsx';
import ProbabilityMeter from './components/ProbabilityMeter.jsx';
import StatsComparison from './components/StatsComparison.jsx';
import H2HSection from './components/H2HSection.jsx';
import AnalysisPanel from './components/AnalysisPanel.jsx';
import LoadingSkeleton from './components/LoadingSkeleton.jsx';
import { usePrediction } from './hooks/usePrediction.js';

const TABS = [
  { id: 'fixtures',  label: 'Live Fixtures', icon: '📅' },
  { id: 'analysis',  label: 'Analysis',      icon: '🔍' },
  { id: 'track',     label: 'Track Record',  icon: '📈' },
  { id: 'predict',   label: 'Quick Predict', icon: '⚡' },
];

function TabBar({ active, onSelect }) {
  return (
    <div className="flex gap-1 bg-white/5 rounded-xl p-1 mb-6 overflow-x-auto">
      {TABS.map(tab => (
        <button
          key={tab.id}
          onClick={() => onSelect(tab.id)}
          className={`flex-1 min-w-max flex items-center justify-center gap-1.5 text-sm py-2 px-3 rounded-lg font-medium transition-all ${
            active === tab.id
              ? 'bg-pitch-700 text-white shadow'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <span>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

function LegacyPredict() {
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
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
    <>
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
        <div className="glass-card border border-red-800/40 bg-red-950/20 p-4 mb-6 text-red-400 text-sm">
          <div className="font-semibold mb-1">Prediction Failed</div>
          <div>{error}</div>
        </div>
      )}
      {loading && <LoadingSkeleton />}
      {prediction && !loading && (
        <div className="animate-scaleIn">
          <MatchHeader match={prediction.match} homeTeamInfo={prediction.homeTeamInfo} awayTeamInfo={prediction.awayTeamInfo} prediction={prediction.prediction} />
          <ProbabilityMeter homeTeam={prediction.match.homeTeam} awayTeam={prediction.match.awayTeam} homeWin={prediction.prediction.homeWinProbability} draw={prediction.prediction.drawProbability} awayWin={prediction.prediction.awayWinProbability} verdict={prediction.prediction.verdict} />
          <StatsComparison homeTeam={prediction.match.homeTeam} awayTeam={prediction.match.awayTeam} homeInfo={prediction.homeTeamInfo} awayInfo={prediction.awayTeamInfo} />
          <H2HSection homeTeam={prediction.match.homeTeam} awayTeam={prediction.match.awayTeam} h2h={prediction.h2h} />
          <AnalysisPanel prediction={prediction.prediction} />
          <div className="text-center mt-4 text-xs text-gray-600">
            Analysis generated at {new Date(prediction.generatedAt).toLocaleString()}
          </div>
        </div>
      )}
      {!prediction && !loading && !error && (
        <div className="text-center py-16 text-gray-600">
          <div className="text-6xl mb-4">⚽</div>
          <p className="text-lg font-semibold text-gray-500">Select two teams to begin</p>
          <p className="text-sm mt-2">Or click a featured fixture above</p>
        </div>
      )}
    </>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('fixtures');
  const [selectedMatch, setSelectedMatch] = useState(null);

  const handleAnalyzeMatch = useCallback((match) => {
    setSelectedMatch(match);
    setActiveTab('analysis');
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <Header />
        <main className="pb-12">
          <TabBar active={activeTab} onSelect={setActiveTab} />

          {activeTab === 'fixtures' && (
            <FixturesBrowser onAnalyze={handleAnalyzeMatch} />
          )}

          {activeTab === 'analysis' && (
            <AnalysisView preselectedMatch={selectedMatch} />
          )}

          {activeTab === 'track' && (
            <SuccessRatesDashboard />
          )}

          {activeTab === 'predict' && (
            <LegacyPredict />
          )}
        </main>
      </div>

      <footer className="text-center py-8 px-4 border-t border-white/5">
        <p className="text-gray-600 text-sm">
          <span className="text-pitch-600 font-semibold">FootballIQ</span> — Powered by Claude AI · football-data.org · The Odds API
        </p>
        <p className="text-gray-700 text-xs mt-1">
          Data is for informational purposes only. Not betting advice. Gamble responsibly.
        </p>
      </footer>
    </div>
  );
}
