import React from 'react';

function impliedProb(odds) {
  return odds ? ((1 / odds) * 100).toFixed(0) : null;
}

export default function OddsCard({ odds }) {
  if (!odds?.h2h) {
    return (
      <div className="glass-card p-4 border-white/5">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-amber-400">📊</span>
          <span className="text-sm font-semibold text-white">Bookmaker Odds</span>
        </div>
        <p className="text-xs text-gray-600">
          No odds data — set ODDS_API_KEY to enable live bookmaker odds comparison.
        </p>
      </div>
    );
  }

  const { h2h, totals } = odds;
  const t25 = totals?.['2.5'];

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-amber-400">📊</span>
        <span className="text-sm font-semibold text-white">Bookmaker Odds</span>
        <span className="ml-auto text-xs text-gray-600">{h2h.bookmaker}</span>
      </div>

      {/* 1X2 */}
      <div className="mb-3">
        <div className="text-xs text-gray-500 mb-1.5">1X2</div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Home', odds: h2h.home },
            { label: 'Draw', odds: h2h.draw },
            { label: 'Away', odds: h2h.away },
          ].map(({ label, odds: o }) => (
            <div key={label} className="bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-gray-500 mb-0.5">{label}</div>
              <div className="text-white font-bold text-sm">{o ?? 'N/A'}</div>
              <div className="text-xs text-gray-600">{impliedProb(o)}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Over/Under 2.5 */}
      {t25 && (
        <div>
          <div className="text-xs text-gray-500 mb-1.5">Over / Under 2.5 Goals</div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Over 2.5', odds: t25.over },
              { label: 'Under 2.5', odds: t25.under },
            ].map(({ label, odds: o }) => (
              <div key={label} className="bg-white/5 rounded-lg p-2 text-center">
                <div className="text-xs text-gray-500 mb-0.5">{label}</div>
                <div className="text-white font-bold text-sm">{o ?? 'N/A'}</div>
                <div className="text-xs text-gray-600">{impliedProb(o)}%</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
