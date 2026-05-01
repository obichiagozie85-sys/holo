import React from "react";

const FEATURED = [
  { home: "Manchester City", away: "Arsenal", label: "Title Race Decider" },
  { home: "Real Madrid", away: "Barcelona", label: "El Clásico" },
  { home: "Liverpool", away: "Manchester United", label: "North West Derby" },
  { home: "Bayern Munich", away: "Borussia Dortmund", label: "Der Klassiker" },
  { home: "Inter Milan", away: "AC Milan", label: "Derby della Madonnina" },
];

export default function FeaturedMatches({ onSelect }) {
  return (
    <div className="mb-8">
      <div className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-3">
        ⭐ Featured Fixtures
      </div>
      <div className="flex flex-wrap gap-2">
        {FEATURED.map((m) => (
          <button
            key={`${m.home}_${m.away}`}
            onClick={() => onSelect(m.home, m.away)}
            className="glass-card-hover px-3 py-2 text-sm group"
          >
            <div className="text-gray-300 group-hover:text-white transition-colors text-xs font-medium">
              {m.home} vs {m.away}
            </div>
            <div className="text-pitch-600 text-xs">{m.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
