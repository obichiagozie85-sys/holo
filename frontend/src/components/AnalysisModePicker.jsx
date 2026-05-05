import React from 'react';

const MODE_META = {
  match_result:    { icon: '🏆', color: 'emerald' },
  over_under:      { icon: '⚽', color: 'blue'    },
  btts:            { icon: '🎯', color: 'amber'   },
  value_bet:       { icon: '💰', color: 'purple'  },
  asian_handicap:  { icon: '⚖️', color: 'cyan'    },
  clean_sheet:     { icon: '🧤', color: 'indigo'  },
  corners:         { icon: '📐', color: 'orange'  },
  cards:           { icon: '🟨', color: 'red'     },
};

const COLOR_ACTIVE = {
  emerald: 'border-emerald-600  bg-emerald-900/30 text-emerald-300',
  blue:    'border-blue-600     bg-blue-900/30    text-blue-300',
  amber:   'border-amber-600    bg-amber-900/30   text-amber-300',
  purple:  'border-purple-600   bg-purple-900/30  text-purple-300',
  cyan:    'border-cyan-600     bg-cyan-900/30    text-cyan-300',
  indigo:  'border-indigo-600   bg-indigo-900/30  text-indigo-300',
  orange:  'border-orange-600   bg-orange-900/30  text-orange-300',
  red:     'border-red-600      bg-red-900/30     text-red-300',
};

export default function AnalysisModePicker({ modes, selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {Object.entries(modes).map(([key, info]) => {
        const meta = MODE_META[key] || { icon: '🔍', color: 'emerald' };
        const isActive = selected === key;
        return (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`rounded-xl border p-3 text-left transition-all ${
              isActive
                ? COLOR_ACTIVE[meta.color]
                : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:bg-white/8'
            }`}
          >
            <div className="text-xl mb-1">{meta.icon}</div>
            <div className="text-xs font-semibold leading-tight">{info.label}</div>
            <div className="text-xs opacity-60 mt-0.5 leading-tight">{info.description}</div>
          </button>
        );
      })}
    </div>
  );
}
