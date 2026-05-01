import React from "react";
import { Zap, TrendingUp, Shield } from "lucide-react";

export default function Header() {
  return (
    <header className="relative overflow-hidden">
      {/* Pitch lines decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-pitch-800/30" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-pitch-800/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-pitch-800/20" />
      </div>

      <div className="relative z-10 text-center py-16 px-4">
        <div className="inline-flex items-center gap-2 bg-pitch-900/60 border border-pitch-700/50 rounded-full px-4 py-1.5 mb-6">
          <Zap size={14} className="text-pitch-400" />
          <span className="text-pitch-400 text-sm font-medium tracking-wide">AI-Powered Analytics</span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-4">
          <span className="text-white">Football</span>
          <span className="text-pitch-400">IQ</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
          Deep statistical match analysis powered by AI. Past seasons, current form,
          head-to-head records — all synthesized into precise predictions with transparent reasoning.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-pitch-500" />
            <span>Real-time form analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-pitch-500" />
            <span>Historical H2H data</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-pitch-500" />
            <span>Claude AI reasoning</span>
          </div>
        </div>
      </div>
    </header>
  );
}
