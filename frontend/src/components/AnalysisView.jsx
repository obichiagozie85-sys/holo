import React, { useState, useEffect } from 'react';
import AnalysisModePicker from './AnalysisModePicker.jsx';
import AnalysisResult from './AnalysisResult.jsx';
import OddsCard from './OddsCard.jsx';
import LoadingSkeleton from './LoadingSkeleton.jsx';
import { useAnalysis } from '../hooks/useAnalysis.js';

const API = import.meta.env.VITE_API_URL || '/api';

export default function AnalysisView({ preselectedMatch }) {
  const [modes, setModes] = useState({});
  const [selectedMode, setSelectedMode] = useState('match_result');
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
  const { result, loading, error, analyze, reset } = useAnalysis();

  // Load available modes from backend
  useEffect(() => {
    fetch(`${API}/analysis/modes`)
      .then(r => r.json())
      .then(setModes)
      .catch(() => {});
  }, []);

  // Pre-fill from fixture selection
  useEffect(() => {
    if (preselectedMatch) {
      setHomeTeam(preselectedMatch.homeTeam?.name || '');
      setAwayTeam(preselectedMatch.awayTeam?.name || '');
      reset();
    }
  }, [preselectedMatch, reset]);

  const handleAnalyze = () => {
    if (!homeTeam || !awayTeam) return;
    analyze({
      matchId: preselectedMatch?.id || undefined,
      homeTeamName: homeTeam,
      awayTeamName: awayTeam,
      mode: selectedMode,
      competition: preselectedMatch?.competition?.code,
    });
  };

  const clearMatch = () => {
    setHomeTeam('');
    setAwayTeam('');
    reset();
  };

  return (
    <div className="space-y-5">
      {/* Match input */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-white mb-4 text-sm">
          {preselectedMatch ? 'Selected Fixture' : 'Enter Match'}
        </h3>

        {preselectedMatch ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {preselectedMatch.homeTeam?.crest && (
                  <img src={preselectedMatch.homeTeam.crest} alt="" className="w-8 h-8 object-contain" />
                )}
                <span className="font-semibold text-white">{preselectedMatch.homeTeam?.name}</span>
              </div>
              <span className="text-gray-500">vs</span>
              <div className="flex items-center gap-2">
                {preselectedMatch.awayTeam?.crest && (
                  <img src={preselectedMatch.awayTeam.crest} alt="" className="w-8 h-8 object-contain" />
                )}
                <span className="font-semibold text-white">{preselectedMatch.awayTeam?.name}</span>
              </div>
            </div>
            <button onClick={clearMatch} className="text-xs text-gray-500 hover:text-gray-300">Change</button>
          </div>
        ) : (
          <div className="flex gap-3">
            <input
              value={homeTeam}
              onChange={e => setHomeTeam(e.target.value)}
              placeholder="Home team (e.g. Arsenal)"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-pitch-600"
            />
            <span className="text-gray-500 self-center font-bold">vs</span>
            <input
              value={awayTeam}
              onChange={e => setAwayTeam(e.target.value)}
              placeholder="Away team (e.g. Chelsea)"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-pitch-600"
            />
          </div>
        )}
      </div>

      {/* Mode picker */}
      {Object.keys(modes).length > 0 && (
        <div className="glass-card p-5">
          <h3 className="font-semibold text-white mb-4 text-sm">Analysis Mode</h3>
          <AnalysisModePicker modes={modes} selected={selectedMode} onSelect={setSelectedMode} />
        </div>
      )}

      {/* Run button */}
      <button
        onClick={handleAnalyze}
        disabled={loading || !homeTeam || !awayTeam}
        className="w-full btn-primary py-3.5 font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            Analyzing...
          </span>
        ) : `Run ${modes[selectedMode]?.label || 'Analysis'}`}
      </button>

      {error && (
        <div className="glass-card border border-red-800/40 bg-red-950/20 p-4 text-red-400 text-sm">
          <div className="font-semibold mb-1">Analysis failed</div>
          <div className="text-red-400/80">{error}</div>
        </div>
      )}

      {loading && <LoadingSkeleton />}

      {result && !loading && (
        <div className="space-y-4 animate-scaleIn">
          {result.odds && <OddsCard odds={result.odds} />}
          <AnalysisResult result={result} />
        </div>
      )}
    </div>
  );
}
