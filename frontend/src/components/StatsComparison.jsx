import React from "react";

function StatRow({ label, homeVal, awayVal, higherIsBetter = true, format = (v) => v }) {
  const homeNum = parseFloat(homeVal);
  const awayNum = parseFloat(awayVal);
  const total = homeNum + awayNum || 1;
  const homeWidth = (homeNum / total) * 100;
  const awayWidth = (awayNum / total) * 100;

  const homeIsBetter = higherIsBetter ? homeNum > awayNum : homeNum < awayNum;
  const awayIsBetter = higherIsBetter ? awayNum > homeNum : awayNum < homeNum;

  return (
    <div className="py-3 border-b border-white/5 last:border-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className={`text-sm font-semibold ${homeIsBetter ? "text-pitch-400" : "text-gray-300"}`}>
          {format(homeVal)}
        </span>
        <span className="text-xs text-gray-500 text-center">{label}</span>
        <span className={`text-sm font-semibold ${awayIsBetter ? "text-blue-400" : "text-gray-300"}`}>
          {format(awayVal)}
        </span>
      </div>
      <div className="flex gap-1 h-1.5">
        <div className="flex-1 flex justify-end">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${homeIsBetter ? "bg-pitch-500" : "bg-gray-700"}`}
            style={{ width: `${homeWidth}%` }}
          />
        </div>
        <div className="w-px bg-white/20" />
        <div className="flex-1">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${awayIsBetter ? "bg-blue-500" : "bg-gray-700"}`}
            style={{ width: `${awayWidth}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function StatsComparison({ homeTeam, awayTeam, homeInfo, awayInfo }) {
  return (
    <div className="glass-card p-6 mb-6">
      <h3 className="font-display text-lg font-semibold text-white mb-2 flex items-center gap-2">
        <span>📉</span> Season Stats Comparison
      </h3>
      <div className="flex justify-between text-xs font-semibold uppercase tracking-widest mb-4">
        <span className="text-pitch-400">{homeTeam}</span>
        <span className="text-gray-600">Stat</span>
        <span className="text-blue-400">{awayTeam}</span>
      </div>

      <StatRow
        label="xG (Expected Goals)"
        homeVal={homeInfo.xG}
        awayVal={awayInfo.xG}
      />
      <StatRow
        label="Goals Scored"
        homeVal={homeInfo.goalsFor}
        awayVal={awayInfo.goalsFor}
      />
      <StatRow
        label="Goals Conceded"
        homeVal={homeInfo.goalsAgainst}
        awayVal={awayInfo.goalsAgainst}
        higherIsBetter={false}
      />
      <StatRow
        label="Clean Sheets"
        homeVal={homeInfo.cleanSheets}
        awayVal={awayInfo.cleanSheets}
      />

      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-gray-500 mb-2 font-semibold uppercase tracking-widest text-pitch-400/70">{homeTeam} Squad</div>
            <div className="space-y-1.5">
              {homeInfo.keyPlayers?.map((p) => (
                <div key={p} className="text-xs text-gray-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-pitch-500" />
                  {p}
                </div>
              ))}
              {homeInfo.injuries?.map((inj) => (
                <div key={inj} className="text-xs text-red-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  ⚠️ {inj}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-2 font-semibold uppercase tracking-widest text-blue-400/70">{awayTeam} Squad</div>
            <div className="space-y-1.5">
              {awayInfo.keyPlayers?.map((p) => (
                <div key={p} className="text-xs text-gray-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {p}
                </div>
              ))}
              {awayInfo.injuries?.map((inj) => (
                <div key={inj} className="text-xs text-red-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  ⚠️ {inj}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
