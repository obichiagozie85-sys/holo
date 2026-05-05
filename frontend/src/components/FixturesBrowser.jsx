import React, { useEffect, useState } from 'react';
import { useFixtures } from '../hooks/useFixtures.js';

const COMPETITION_OPTIONS = [
  { code: 'PL',  label: 'Premier League', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { code: 'PD',  label: 'La Liga',        flag: '🇪🇸' },
  { code: 'BL1', label: 'Bundesliga',     flag: '🇩🇪' },
  { code: 'SA',  label: 'Serie A',        flag: '🇮🇹' },
  { code: 'FL1', label: 'Ligue 1',        flag: '🇫🇷' },
  { code: 'CL',  label: 'Champions League', flag: '⭐' },
];

function groupByDate(matches) {
  const groups = {};
  for (const m of matches) {
    const day = m.utcDate.split('T')[0];
    if (!groups[day]) groups[day] = [];
    groups[day].push(m);
  }
  return groups;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
}

function formatTime(utcDate) {
  return new Date(utcDate).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function FixtureCard({ match, onAnalyze }) {
  const comp = COMPETITION_OPTIONS.find(c => c.code === match.competition?.code);
  return (
    <div className="glass-card p-4 hover:border-pitch-600/40 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500 flex items-center gap-1">
          {comp ? `${comp.flag} ${comp.label}` : match.competition?.name || 'Unknown'}
        </span>
        <span className="text-xs text-gray-600">{formatTime(match.utcDate)}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 text-right">
          <div className="flex items-center justify-end gap-2">
            {match.homeTeam?.crest && (
              <img src={match.homeTeam.crest} alt="" className="w-7 h-7 object-contain" />
            )}
            <span className="font-semibold text-white text-sm">{match.homeTeam?.shortName || match.homeTeam?.name}</span>
          </div>
        </div>
        <div className="text-gray-500 font-bold text-xs px-2">vs</div>
        <div className="flex-1 text-left">
          <div className="flex items-center gap-2">
            {match.awayTeam?.crest && (
              <img src={match.awayTeam.crest} alt="" className="w-7 h-7 object-contain" />
            )}
            <span className="font-semibold text-white text-sm">{match.awayTeam?.shortName || match.awayTeam?.name}</span>
          </div>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-white/5 flex justify-end">
        <button
          onClick={() => onAnalyze(match)}
          className="text-xs font-semibold text-pitch-400 hover:text-pitch-300 border border-pitch-700/40 hover:border-pitch-600 px-3 py-1.5 rounded-lg transition-colors"
        >
          Analyze Match
        </button>
      </div>
    </div>
  );
}

export default function FixturesBrowser({ onAnalyze }) {
  const { fixtures, loading, error, fetchFixtures } = useFixtures();
  const [selectedComps, setSelectedComps] = useState(['PL', 'PD', 'BL1', 'SA', 'FL1', 'CL']);
  const [days, setDays] = useState(7);

  useEffect(() => {
    fetchFixtures({ competitions: selectedComps.join(','), days });
  }, []);

  const handleSearch = () => {
    fetchFixtures({ competitions: selectedComps.join(','), days });
  };

  const toggleComp = (code) => {
    setSelectedComps(prev =>
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const matches = fixtures?.matches || [];
  const grouped = groupByDate(matches);
  const sortedDays = Object.keys(grouped).sort();

  return (
    <div>
      {/* Filters */}
      <div className="glass-card p-5 mb-6">
        <h3 className="font-semibold text-white mb-3 text-sm">Competitions</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {COMPETITION_OPTIONS.map(c => (
            <button
              key={c.code}
              onClick={() => toggleComp(c.code)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                selectedComps.includes(c.code)
                  ? 'bg-pitch-900/60 border-pitch-600 text-pitch-300'
                  : 'border-white/10 text-gray-500 hover:border-white/20'
              }`}
            >
              {c.flag} {c.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs text-gray-400">Days ahead:</label>
          {[3, 7, 14].map(d => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                days === d
                  ? 'bg-pitch-900/60 border-pitch-600 text-pitch-300'
                  : 'border-white/10 text-gray-500 hover:border-white/20'
              }`}
            >
              {d} days
            </button>
          ))}
          <button
            onClick={handleSearch}
            disabled={loading || selectedComps.length === 0}
            className="ml-auto btn-primary text-xs px-4 py-2 disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && (
        <div className="glass-card border border-red-800/40 bg-red-950/20 p-4 mb-6 text-red-400 text-sm">
          <div className="font-semibold mb-1">Failed to load fixtures</div>
          <div className="text-red-400/80 text-xs">{error}</div>
          {error.includes('FOOTBALL_DATA_API_KEY') && (
            <div className="mt-2 text-gray-500 text-xs">
              Get a free API key at{' '}
              <span className="text-pitch-400">football-data.org/client/register</span>{' '}
              and set FOOTBALL_DATA_API_KEY in your backend .env file.
            </div>
          )}
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center py-16 text-gray-500">
          <div className="animate-spin w-6 h-6 border-2 border-pitch-600 border-t-transparent rounded-full mr-3" />
          Loading fixtures...
        </div>
      )}

      {!loading && !error && matches.length === 0 && (
        <div className="text-center py-16 text-gray-600">
          <div className="text-4xl mb-3">📅</div>
          <p className="font-semibold text-gray-500">No fixtures found</p>
          <p className="text-sm mt-1">Try adjusting the competitions or days range</p>
        </div>
      )}

      {!loading && sortedDays.map(day => (
        <div key={day} className="mb-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pitch-600 inline-block" />
            {formatDate(day)}
            <span className="text-gray-600 font-normal">({grouped[day].length} matches)</span>
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {grouped[day].map(match => (
              <FixtureCard key={match.id} match={match} onAnalyze={onAnalyze} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
