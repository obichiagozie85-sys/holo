import React from "react";

export default function H2HSection({ homeTeam, awayTeam, h2h }) {
  if (!h2h) {
    return (
      <div className="glass-card p-6 mb-6">
        <h3 className="font-display text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <span>🤝</span> Head-to-Head History
        </h3>
        <p className="text-gray-500 text-sm text-center py-4">No head-to-head data available for this fixture</p>
      </div>
    );
  }

  const total = h2h.homeWins + h2h.draws + h2h.awayWins;
  const homeWinPct = Math.round((h2h.homeWins / total) * 100);
  const drawPct = Math.round((h2h.draws / total) * 100);
  const awayWinPct = 100 - homeWinPct - drawPct;

  return (
    <div className="glass-card p-6 mb-6">
      <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span>🤝</span> Head-to-Head History
      </h3>

      {/* Summary bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1.5">
          <span className="text-pitch-400 font-semibold">{homeTeam}</span>
          <span className="text-gray-500">Draw</span>
          <span className="text-blue-400 font-semibold">{awayTeam}</span>
        </div>
        <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
          <div className="bg-pitch-600 transition-all duration-1000" style={{ width: `${homeWinPct}%` }} />
          <div className="bg-amber-600 transition-all duration-1000" style={{ width: `${drawPct}%` }} />
          <div className="bg-blue-600 transition-all duration-1000" style={{ width: `${awayWinPct}%` }} />
        </div>
        <div className="flex justify-between text-xs font-bold mt-1">
          <span className="text-pitch-400">{h2h.homeWins}W ({homeWinPct}%)</span>
          <span className="text-amber-400">{h2h.draws}D ({drawPct}%)</span>
          <span className="text-blue-400">{h2h.awayWins}W ({awayWinPct}%)</span>
        </div>
      </div>

      <div className="text-xs text-gray-500 mb-3 text-center">
        Avg goals per game: <span className="text-white font-semibold">{h2h.avgGoalsPerGame}</span>
      </div>

      {/* Recent results */}
      <div className="space-y-2">
        <div className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-2">Recent Meetings</div>
        {h2h.recentResults.map((r, i) => {
          const homeWon = r.homeGoals > r.awayGoals;
          const awayWon = r.awayGoals > r.homeGoals;
          return (
            <div key={i} className="flex items-center gap-2 py-2 px-3 bg-white/3 rounded-lg text-xs">
              <span className="text-gray-500 w-20 flex-shrink-0">{r.date}</span>
              <span className={`flex-1 text-right ${homeWon ? "text-pitch-400 font-semibold" : "text-gray-400"}`}>
                {r.home}
              </span>
              <span className="font-display font-bold text-white bg-white/10 px-2 py-0.5 rounded text-sm flex-shrink-0">
                {r.homeGoals} - {r.awayGoals}
              </span>
              <span className={`flex-1 ${awayWon ? "text-blue-400 font-semibold" : "text-gray-400"}`}>
                {r.away}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
