import React, { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { TEAMS_BY_LEAGUE, LEAGUE_FLAGS } from "../data/teams.js";

function TeamDropdown({ label, value, onChange, exclude }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = Object.entries(TEAMS_BY_LEAGUE).reduce((acc, [league, teams]) => {
    const filteredTeams = teams.filter(
      (t) => t !== exclude && t.toLowerCase().includes(search.toLowerCase())
    );
    if (filteredTeams.length > 0) acc[league] = filteredTeams;
    return acc;
  }, {});

  return (
    <div className="relative">
      <label className="block text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
        {label}
      </label>
      <button
        onClick={() => setOpen(!open)}
        className="w-full glass-card px-4 py-4 flex items-center justify-between hover:border-pitch-600/50 transition-all duration-200 text-left"
      >
        <span className={value ? "text-white font-semibold text-lg" : "text-gray-500"}>
          {value || "Select a team..."}
        </span>
        <ChevronDown
          size={18}
          className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-2 glass-card shadow-2xl shadow-black/50 max-h-80 overflow-hidden flex flex-col">
          <div className="p-2 border-b border-white/10">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search teams..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-pitch-600/50"
                autoFocus
              />
            </div>
          </div>
          <div className="overflow-y-auto">
            {Object.entries(filtered).map(([league, teams]) => (
              <div key={league}>
                <div className="px-3 py-2 text-xs text-gray-500 font-semibold uppercase tracking-widest sticky top-0 bg-gray-900/90 backdrop-blur-sm">
                  {LEAGUE_FLAGS[league]} {league}
                </div>
                {teams.map((team) => (
                  <button
                    key={team}
                    onClick={() => { onChange(team); setOpen(false); setSearch(""); }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-pitch-900/50 transition-colors duration-150 ${
                      value === team ? "text-pitch-400 bg-pitch-900/30" : "text-gray-300"
                    }`}
                  >
                    {team}
                  </button>
                ))}
              </div>
            ))}
            {Object.keys(filtered).length === 0 && (
              <div className="px-4 py-6 text-center text-gray-500 text-sm">No teams found</div>
            )}
          </div>
        </div>
      )}
      {open && <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />}
    </div>
  );
}

export default function TeamSelector({ homeTeam, awayTeam, onHomeChange, onAwayChange, onPredict, loading }) {
  const canPredict = homeTeam && awayTeam && !loading;

  return (
    <div className="glass-card p-6 mb-8">
      <h2 className="font-display text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <span>⚽</span> Select Match
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end mb-6">
        <TeamDropdown
          label="Home Team"
          value={homeTeam}
          onChange={onHomeChange}
          exclude={awayTeam}
        />

        <div className="flex flex-col items-center justify-center pb-1">
          <div className="text-2xl font-display font-bold text-gray-500 md:mb-0 mb-2">VS</div>
        </div>

        <TeamDropdown
          label="Away Team"
          value={awayTeam}
          onChange={onAwayChange}
          exclude={homeTeam}
        />
      </div>

      <button
        onClick={onPredict}
        disabled={!canPredict}
        className="pitch-btn w-full flex items-center justify-center gap-3 text-base"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Analysing match data...</span>
          </>
        ) : (
          <>
            <span>⚡</span>
            <span>Generate AI Prediction</span>
          </>
        )}
      </button>

      {loading && (
        <p className="text-center text-xs text-gray-500 mt-3 animate-pulse">
          Claude AI is analysing historical stats, current form, H2H records and tactical patterns...
        </p>
      )}
    </div>
  );
}
