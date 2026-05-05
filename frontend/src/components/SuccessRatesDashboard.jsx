import React, { useState } from 'react';
import { useSuccessRates } from '../hooks/useSuccessRates.js';

const MARKET_LABELS = {
  match_result:   { label: 'Match Result (1X2)', icon: '🏆' },
  over_under:     { label: 'Over/Under (best bet)', icon: '⚽' },
  btts:           { label: 'BTTS prediction', icon: '🎯' },
  clean_sheet:    { label: 'Clean Sheet', icon: '🧤' },
  value_bet:      { label: 'Value Bet (best pick)', icon: '💰' },
  over_2_5_cross: { label: 'Over/Under 2.5 (all modes)', icon: '📊' },
  btts_cross:     { label: 'BTTS signal (all modes)', icon: '📊' },
};

const MODE_LABELS = {
  match_result:   '1X2',
  over_under:     'O/U Goals',
  btts:           'BTTS',
  value_bet:      'Value',
  asian_handicap: 'AH',
  clean_sheet:    'Clean Sheet',
  corners:        'Corners',
  cards:          'Cards',
};

function RateBar({ correct, total, rate }) {
  const pct = rate ?? 0;
  const color = pct >= 60 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : pct >= 40 ? 'bg-orange-500' : 'bg-red-500';
  return (
    <div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-1">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>{correct}/{total} correct</span>
        <span className={`font-bold ${pct >= 60 ? 'text-emerald-400' : pct >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
          {rate !== null ? `${rate}%` : 'N/A'}
        </span>
      </div>
    </div>
  );
}

function ResolveModal({ pred, onResolve, onClose }) {
  const [home, setHome] = useState('');
  const [away, setAway] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (home === '' || away === '') return;
    setSubmitting(true);
    try {
      await onResolve(pred.id, parseInt(home), parseInt(away));
      onClose();
    } catch (err) {
      alert(`Failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-white/10 rounded-2xl p-6 w-full max-w-sm">
        <h3 className="font-semibold text-white mb-1">Enter Match Result</h3>
        <p className="text-sm text-gray-500 mb-4">{pred.homeTeam} vs {pred.awayTeam}</p>
        <div className="flex items-center gap-3 mb-4">
          <input type="number" min="0" max="20" value={home} onChange={e => setHome(e.target.value)}
            placeholder="Home goals"
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pitch-600"
          />
          <span className="text-gray-400 font-bold">-</span>
          <input type="number" min="0" max="20" value={away} onChange={e => setAway(e.target.value)}
            placeholder="Away goals"
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pitch-600"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 border border-white/10 text-gray-400 rounded-lg py-2 text-sm hover:border-white/20">Cancel</button>
          <button onClick={handleSubmit} disabled={submitting || home === '' || away === ''}
            className="flex-1 btn-primary text-sm py-2 disabled:opacity-50">
            {submitting ? 'Saving...' : 'Save Result'}
          </button>
        </div>
      </div>
    </div>
  );
}

function PredictionRow({ pred, onResolve }) {
  const modeLabel = MODE_LABELS[pred.mode] || pred.mode;
  const statusColor = pred.status === 'resolved'
    ? (Object.values(pred.correct || {}).some(Boolean) ? 'text-emerald-400' : 'text-red-400')
    : 'text-amber-400';

  return (
    <div className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0 text-sm">
      <div className="flex-1 min-w-0">
        <div className="text-white font-medium truncate">{pred.homeTeam} vs {pred.awayTeam}</div>
        <div className="text-xs text-gray-500 mt-0.5">
          {modeLabel} · {new Date(pred.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <div className={`text-xs font-semibold ${statusColor}`}>
          {pred.status === 'resolved'
            ? Object.values(pred.correct || {}).some(Boolean) ? '✓ Correct' : '✗ Wrong'
            : 'Pending'}
        </div>
        {pred.result && (
          <div className="text-xs text-gray-500">{pred.result.homeGoals}-{pred.result.awayGoals}</div>
        )}
        {pred.status === 'pending' && (
          <button onClick={() => onResolve(pred)} className="text-xs text-pitch-400 hover:text-pitch-300 mt-0.5">
            Add result
          </button>
        )}
      </div>
    </div>
  );
}

export default function SuccessRatesDashboard() {
  const { stats, history, loading, error, fetchStats, resolveResult } = useSuccessRates();
  const [resolving, setResolving] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-500">
        <div className="animate-spin w-6 h-6 border-2 border-pitch-600 border-t-transparent rounded-full mr-3" />
        Loading stats...
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card border border-red-800/40 bg-red-950/20 p-4 text-red-400 text-sm">
        Failed to load: {error}
      </div>
    );
  }

  const hasData = stats && stats.resolved > 0;

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Predictions', value: stats?.total ?? 0, color: 'text-white' },
          { label: 'Resolved', value: stats?.resolved ?? 0, color: 'text-emerald-400' },
          { label: 'Pending', value: stats?.pending ?? 0, color: 'text-amber-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="glass-card p-4 text-center">
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {!hasData && (
        <div className="text-center py-12 text-gray-600">
          <div className="text-4xl mb-3">📈</div>
          <p className="font-semibold text-gray-500">No resolved predictions yet</p>
          <p className="text-sm mt-1">Run analyses and add results to build your track record</p>
        </div>
      )}

      {hasData && (
        <>
          {/* Market success rates */}
          <div className="glass-card p-5">
            <h3 className="font-semibold text-white mb-4">Success Rate by Market</h3>
            <div className="space-y-4">
              {Object.entries(stats.byMarket || {}).map(([key, val]) => {
                if (!val.total) return null;
                const meta = MARKET_LABELS[key];
                return (
                  <div key={key}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span>{meta?.icon || '📊'}</span>
                      <span className="text-sm text-gray-300">{meta?.label || key}</span>
                    </div>
                    <RateBar correct={val.correct} total={val.total} rate={val.rate} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* By analysis mode */}
          {Object.keys(stats.byMode || {}).length > 0 && (
            <div className="glass-card p-5">
              <h3 className="font-semibold text-white mb-4">Success Rate by Analysis Mode</h3>
              <div className="space-y-3">
                {Object.entries(stats.byMode).map(([mode, val]) => (
                  <div key={mode} className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 w-28">{MODE_LABELS[mode] || mode}</span>
                    <div className="flex-1">
                      <RateBar correct={val.correct} total={val.total} rate={val.rate} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Prediction history */}
      {history.length > 0 && (
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Recent Predictions</h3>
            <button onClick={fetchStats} className="text-xs text-pitch-400 hover:text-pitch-300">Refresh</button>
          </div>
          <div>
            {history.map(pred => (
              <PredictionRow key={pred.id} pred={pred} onResolve={setResolving} />
            ))}
          </div>
        </div>
      )}

      {resolving && (
        <ResolveModal
          pred={resolving}
          onResolve={resolveResult}
          onClose={() => setResolving(null)}
        />
      )}
    </div>
  );
}
