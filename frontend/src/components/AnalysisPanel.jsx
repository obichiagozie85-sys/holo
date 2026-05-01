import React, { useState } from "react";
import { Sword, Shield, Brain, Clock, Users, TrendingUp, Target } from "lucide-react";

function AnalysisSection({ icon: Icon, title, content, color = "pitch" }) {
  const colorMap = {
    pitch: "text-pitch-400 bg-pitch-900/30 border-pitch-800/30",
    amber: "text-amber-400 bg-amber-950/30 border-amber-900/30",
    blue: "text-blue-400 bg-blue-950/30 border-blue-900/30",
    purple: "text-purple-400 bg-purple-950/30 border-purple-900/30",
    red: "text-red-400 bg-red-950/30 border-red-900/30",
  };

  return (
    <div className={`border rounded-xl p-4 ${colorMap[color]}`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon size={16} className={colorMap[color].split(" ")[0]} />
        <span className="font-semibold text-sm text-white">{title}</span>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{content}</p>
    </div>
  );
}

function KeyFactors({ factors }) {
  return (
    <div className="glass-card p-6 mb-6">
      <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span>🔑</span> Key Prediction Factors
      </h3>
      <div className="space-y-3">
        {factors.map((factor, i) => (
          <div key={i} className="flex gap-3 items-start">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-pitch-900/60 border border-pitch-700/40 flex items-center justify-center text-xs font-bold text-pitch-400">
              {i + 1}
            </div>
            <p className="text-gray-300 text-sm leading-relaxed pt-0.5">{factor}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AnalysisPanel({ prediction }) {
  return (
    <div className="space-y-6">
      <KeyFactors factors={prediction.keyFactors} />

      <div className="glass-card p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span>🧠</span> Tactical Analysis
        </h3>
        <div className="grid gap-3">
          <AnalysisSection
            icon={Sword}
            title="Offensive Analysis"
            content={prediction.offensiveAnalysis}
            color="pitch"
          />
          <AnalysisSection
            icon={Shield}
            title="Defensive Analysis"
            content={prediction.defensiveAnalysis}
            color="blue"
          />
          <AnalysisSection
            icon={Brain}
            title="Tactical Battleground"
            content={prediction.tacticalBattleground}
            color="purple"
          />
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span>📈</span> Context & History
        </h3>
        <div className="grid gap-3">
          <AnalysisSection
            icon={Clock}
            title="Form Analysis"
            content={prediction.formAnalysis}
            color="amber"
          />
          <AnalysisSection
            icon={Users}
            title="Head-to-Head Insight"
            content={prediction.h2hInsight}
            color="blue"
          />
          <AnalysisSection
            icon={TrendingUp}
            title="Injury Impact"
            content={prediction.injuryImpact}
            color="red"
          />
        </div>
      </div>

      {prediction.bettingInsight && (
        <div className="glass-card p-6 border-amber-800/30">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-900/40 border border-amber-700/30 flex items-center justify-center flex-shrink-0">
              <Target size={16} className="text-amber-400" />
            </div>
            <div>
              <div className="text-amber-400 font-semibold text-sm mb-1">Betting Insight</div>
              <p className="text-gray-300 text-sm leading-relaxed">{prediction.bettingInsight}</p>
              <p className="text-gray-600 text-xs mt-2">⚠️ For informational purposes only. Gamble responsibly.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
