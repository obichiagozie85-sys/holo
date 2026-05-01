import React from "react";
import { TEAM_COLORS } from "../data/teams.js";

function FormBadge({ result }) {
  const styles = {
    W: "bg-pitch-600 text-white",
    D: "bg-amber-600 text-white",
    L: "bg-red-700 text-white",
  };
  return (
    <span className={`form-badge ${styles[result] || "bg-gray-700"}`}>{result}</span>
  );
}

export default function MatchHeader({ match, homeTeamInfo, awayTeamInfo, prediction }) {
  const homeColors = TEAM_COLORS[match.homeTeam] || { primary: "#22c55e", secondary: "#052e16" };
  const awayColors = TEAM_COLORS[match.awayTeam] || { primary: "#3b82f6", secondary: "#1e3a5f" };

  const verdictLabel = {
    HOME_WIN: match.homeTeam,
    DRAW: "Draw",
    AWAY_WIN: match.awayTeam,
  }[prediction.verdict] || "Unknown";

  const confidenceColor =
    prediction.confidence >= 70 ? "text-pitch-400" :
    prediction.confidence >= 50 ? "text-amber-400" : "text-red-400";

  return (
    <div className="glass-card overflow-hidden mb-6">
      {/* Team header */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center p-6 gap-4">
        {/* Home */}
        <div className="text-center">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl font-bold shadow-lg"
            style={{ background: `linear-gradient(135deg, ${homeColors.primary}30, ${homeColors.primary}10)`, border: `1px solid ${homeColors.primary}40` }}
          >
            {match.homeTeam.charAt(0)}
          </div>
          <div className="font-display font-bold text-white text-base leading-tight">{match.homeTeam}</div>
          <div className="text-xs text-gray-500 mt-1">{homeTeamInfo.manager}</div>
          <div className="text-xs text-gray-400 mt-1">{homeTeamInfo.record}</div>
          <div className="flex justify-center gap-1 mt-2">
            {homeTeamInfo.form.map((f, i) => <FormBadge key={i} result={f} />)}
          </div>
        </div>

        {/* VS + Score */}
        <div className="text-center">
          <div className="text-3xl font-display font-black text-gray-600 mb-1">VS</div>
          <div className="bg-pitch-900/60 border border-pitch-700/40 rounded-xl px-4 py-2 mb-2">
            <div className="text-pitch-400 text-xs font-semibold uppercase tracking-widest mb-1">Predicted Score</div>
            <div className="font-display text-3xl font-black text-white">{prediction.predictedScore}</div>
          </div>
          <div className={`text-xs font-semibold ${confidenceColor}`}>
            {prediction.confidence}% confidence
          </div>
        </div>

        {/* Away */}
        <div className="text-center">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl font-bold shadow-lg"
            style={{ background: `linear-gradient(135deg, ${awayColors.primary}30, ${awayColors.primary}10)`, border: `1px solid ${awayColors.primary}40` }}
          >
            {match.awayTeam.charAt(0)}
          </div>
          <div className="font-display font-bold text-white text-base leading-tight">{match.awayTeam}</div>
          <div className="text-xs text-gray-500 mt-1">{awayTeamInfo.manager}</div>
          <div className="text-xs text-gray-400 mt-1">{awayTeamInfo.record}</div>
          <div className="flex justify-center gap-1 mt-2">
            {awayTeamInfo.form.map((f, i) => <FormBadge key={i} result={f} />)}
          </div>
        </div>
      </div>

      {/* Verdict banner */}
      <div className="border-t border-white/10 bg-pitch-950/40 px-6 py-3 flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Verdict:</span>
          <span className="font-semibold text-pitch-400">{verdictLabel}</span>
        </div>
        <div className="text-gray-600">|</div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Goals:</span>
          <span className="font-semibold text-white">{prediction.overUnder} {prediction.expectedGoals}</span>
        </div>
        <div className="text-gray-600">|</div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">BTTS:</span>
          <span className={`font-semibold ${prediction.btts ? "text-pitch-400" : "text-red-400"}`}>
            {prediction.btts ? "Yes" : "No"}
          </span>
        </div>
        <div className="text-gray-600">|</div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Risk:</span>
          <span className={`font-semibold ${
            prediction.riskLevel === "LOW" ? "text-pitch-400" :
            prediction.riskLevel === "MEDIUM" ? "text-amber-400" : "text-red-400"
          }`}>{prediction.riskLevel}</span>
        </div>
      </div>
    </div>
  );
}
