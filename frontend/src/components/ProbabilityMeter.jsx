import React, { useEffect, useState } from "react";

function CircleProgress({ value, color, size = 120, strokeWidth = 10 }) {
  const [animated, setAnimated] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 100);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      />
    </svg>
  );
}

export default function ProbabilityMeter({ homeTeam, awayTeam, homeWin, draw, awayWin, verdict }) {
  const outcomes = [
    {
      label: homeTeam,
      sublabel: "Home Win",
      value: homeWin,
      color: "#22c55e",
      bgColor: "from-pitch-900/60 to-pitch-950/60",
      borderColor: verdict === "HOME_WIN" ? "border-pitch-500" : "border-white/10",
      isWinner: verdict === "HOME_WIN",
    },
    {
      label: "Draw",
      sublabel: "Neither team wins",
      value: draw,
      color: "#f59e0b",
      bgColor: "from-amber-950/60 to-gray-950/60",
      borderColor: verdict === "DRAW" ? "border-amber-500" : "border-white/10",
      isWinner: verdict === "DRAW",
    },
    {
      label: awayTeam,
      sublabel: "Away Win",
      value: awayWin,
      color: "#3b82f6",
      bgColor: "from-blue-950/60 to-gray-950/60",
      borderColor: verdict === "AWAY_WIN" ? "border-blue-500" : "border-white/10",
      isWinner: verdict === "AWAY_WIN",
    },
  ];

  return (
    <div className="glass-card p-6 mb-6">
      <h3 className="font-display text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <span>📊</span> Win Probability
      </h3>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {outcomes.map((o) => (
          <div
            key={o.label}
            className={`relative bg-gradient-to-b ${o.bgColor} border ${o.borderColor} rounded-2xl p-4 text-center transition-all duration-300 ${
              o.isWinner ? "shadow-lg" : ""
            }`}
          >
            {o.isWinner && (
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-pitch-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">
                Predicted
              </div>
            )}
            <div className="flex justify-center mb-3">
              <div className="relative">
                <CircleProgress value={o.value} color={o.color} size={100} strokeWidth={9} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-xl font-bold text-white">{o.value}%</span>
                </div>
              </div>
            </div>
            <div className="text-white font-semibold text-sm leading-tight truncate">{o.label}</div>
            <div className="text-gray-500 text-xs mt-0.5">{o.sublabel}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div className="space-y-2">
        {outcomes.map((o) => (
          <div key={o.label} className="flex items-center gap-3">
            <div className="w-24 text-right text-xs text-gray-400 truncate">{o.label}</div>
            <div className="flex-1 stat-bar-track">
              <div
                className="stat-bar-fill"
                style={{
                  width: `${o.value}%`,
                  backgroundColor: o.color,
                  boxShadow: o.isWinner ? `0 0 8px ${o.color}60` : "none",
                }}
              />
            </div>
            <div className="w-10 text-xs font-semibold" style={{ color: o.color }}>
              {o.value}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
