import React from 'react';

// --- helpers ---

function RiskBadge({ level }) {
  const colors = { LOW: 'text-emerald-400 bg-emerald-900/30 border-emerald-700/40', MEDIUM: 'text-amber-400 bg-amber-900/30 border-amber-700/40', HIGH: 'text-red-400 bg-red-900/30 border-red-700/40' };
  return <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${colors[level] || colors.MEDIUM}`}>{level} risk</span>;
}

function ConfidenceMeter({ value }) {
  const color = value >= 70 ? 'bg-emerald-500' : value >= 50 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs font-semibold text-white w-8 text-right">{value}%</span>
    </div>
  );
}

function ProbBar({ label, value, color = 'bg-pitch-500' }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-400 w-28 flex-shrink-0 text-xs">{label}</span>
      <div className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} flex items-center justify-end pr-1.5`} style={{ width: `${value}%` }}>
          <span className="text-white text-xs font-bold">{value}%</span>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="glass-card p-5 space-y-3">
      <h4 className="font-semibold text-white text-sm">{title}</h4>
      {children}
    </div>
  );
}

function KeyFactors({ factors }) {
  if (!factors?.length) return null;
  return (
    <Section title="🔑 Key Factors">
      {factors.map((f, i) => (
        <div key={i} className="flex gap-3 items-start">
          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-pitch-900/60 border border-pitch-700/40 flex items-center justify-center text-xs font-bold text-pitch-400">{i + 1}</span>
          <p className="text-gray-300 text-sm leading-relaxed">{f}</p>
        </div>
      ))}
    </Section>
  );
}

// --- Mode-specific result renderers ---

function MatchResultDisplay({ a }) {
  return (
    <div className="space-y-4">
      <Section title="Match Result Probabilities">
        <ProbBar label="Home Win" value={a.homeWinProbability} color="bg-emerald-600" />
        <ProbBar label="Draw" value={a.drawProbability} color="bg-amber-600" />
        <ProbBar label="Away Win" value={a.awayWinProbability} color="bg-red-600" />
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <div>
            <div className="text-xs text-gray-500 mb-0.5">Predicted Score</div>
            <div className="text-white font-bold">{a.predictedScore}</div>
          </div>
          <div className="ml-auto">
            <div className="text-xs text-gray-500 mb-0.5">Expected Goals</div>
            <div className="text-white font-bold">{a.expectedGoals}</div>
          </div>
          <div className="ml-4">
            <div className="text-xs text-gray-500 mb-0.5">BTTS</div>
            <div className={`font-bold ${a.btts ? 'text-emerald-400' : 'text-red-400'}`}>{a.btts ? 'Yes' : 'No'}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">Confidence</span>
          <div className="flex-1"><ConfidenceMeter value={a.confidence} /></div>
          {a.riskLevel && <RiskBadge level={a.riskLevel} />}
        </div>
      </Section>

      {a.offensiveAnalysis && (
        <Section title="Tactical Analysis">
          <p className="text-gray-300 text-sm"><span className="text-emerald-400 font-semibold">Attack: </span>{a.offensiveAnalysis}</p>
          {a.defensiveAnalysis && <p className="text-gray-300 text-sm"><span className="text-blue-400 font-semibold">Defence: </span>{a.defensiveAnalysis}</p>}
          {a.tacticalBattleground && <p className="text-gray-300 text-sm"><span className="text-purple-400 font-semibold">Tactical: </span>{a.tacticalBattleground}</p>}
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />

      {(a.formAnalysis || a.h2hInsight) && (
        <Section title="Context">
          {a.formAnalysis && <p className="text-gray-300 text-sm"><span className="text-amber-400 font-semibold">Form: </span>{a.formAnalysis}</p>}
          {a.h2hInsight && <p className="text-gray-300 text-sm"><span className="text-blue-400 font-semibold">H2H: </span>{a.h2hInsight}</p>}
        </Section>
      )}

      {(a.bettingInsight || a.valueAssessment) && (
        <Section title="💰 Betting Intelligence">
          {a.bettingInsight && <p className="text-gray-300 text-sm">{a.bettingInsight}</p>}
          {a.valueAssessment && a.valueAssessment !== 'No odds data for comparison' && (
            <p className="text-amber-300 text-sm border-t border-white/10 pt-2 mt-2">{a.valueAssessment}</p>
          )}
        </Section>
      )}
    </div>
  );
}

function OverUnderDisplay({ a }) {
  const lines = [
    { label: 'Over 0.5', prob: a.over05Probability, under: a.under05Probability },
    { label: 'Over 1.5', prob: a.over15Probability, under: a.under15Probability },
    { label: 'Over 2.5', prob: a.over25Probability, under: a.under25Probability },
    { label: 'Over 3.5', prob: a.over35Probability, under: a.under35Probability },
    { label: 'Over 4.5', prob: a.over45Probability, under: a.under45Probability },
  ];
  const isBest = (line) => a.bestBet?.includes(line.replace('Over ', '').replace('.', '_'));

  return (
    <div className="space-y-4">
      <Section title="Goals Market Probabilities">
        <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
          <span>Expected Goals: <span className="text-white font-bold">{a.expectedGoals}</span></span>
          <span>Home: {a.homeGoalExpectation} | Away: {a.awayGoalExpectation}</span>
        </div>
        <div className="space-y-2">
          {lines.map(({ label, prob, under }) => {
            const line = label.replace('Over ', '');
            const best = a.bestBet?.includes(line.replace('.', '_'));
            return (
              <div key={label} className={`rounded-lg p-2 ${best ? 'bg-blue-900/30 border border-blue-700/40' : ''}`}>
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span className={best ? 'text-blue-300 font-semibold' : ''}>{label} {best ? '⭐ Best Bet' : ''}</span>
                  <span>Under {line}: {under ?? '—'}%</span>
                </div>
                <div className="flex gap-1 h-3">
                  <div className="bg-blue-600 rounded-l-full" style={{ width: `${prob ?? 0}%` }} />
                  <div className="bg-red-900/60 rounded-r-full" style={{ width: `${under ?? 0}%` }} />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-0.5">
                  <span>{prob ?? '—'}%</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <span className="text-xs text-gray-500">Confidence</span>
          <div className="flex-1"><ConfidenceMeter value={a.confidence} /></div>
          {a.riskLevel && <RiskBadge level={a.riskLevel} />}
        </div>
      </Section>

      {a.goalsAnalysis && (
        <Section title="Goals Analysis">
          <p className="text-gray-300 text-sm">{a.goalsAnalysis}</p>
          {a.h2hGoalsInsight && <p className="text-amber-300 text-sm border-t border-white/10 pt-2 mt-2">{a.h2hGoalsInsight}</p>}
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />

      {a.valueAssessment && a.valueAssessment !== 'No odds data' && (
        <Section title="💰 Value Assessment">
          <p className="text-gray-300 text-sm">{a.valueAssessment}</p>
        </Section>
      )}
    </div>
  );
}

function BTTSDisplay({ a }) {
  return (
    <div className="space-y-4">
      <Section title="Both Teams to Score">
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div className={`rounded-xl p-4 text-center border ${a.bttsYes ? 'border-emerald-600 bg-emerald-900/30' : 'border-red-700/40 bg-red-950/20'}`}>
            <div className="text-2xl mb-1">{a.bttsYes ? '✅' : '❌'}</div>
            <div className={`text-lg font-bold ${a.bttsYes ? 'text-emerald-400' : 'text-red-400'}`}>BTTS {a.bttsYes ? 'YES' : 'NO'}</div>
            <div className="text-gray-400 text-sm mt-0.5">{a.bttsProbability}% probability</div>
          </div>
          <div className="space-y-2">
            <div><div className="text-xs text-gray-500 mb-0.5">Home scores</div><ConfidenceMeter value={a.homeScoreProbability} /></div>
            <div><div className="text-xs text-gray-500 mb-0.5">Away scores</div><ConfidenceMeter value={a.awayScoreProbability} /></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white/5 rounded p-2"><div className="text-gray-500 mb-0.5">Home clean sheet</div><div className="text-white font-semibold">{a.homeCleanSheetProbability}%</div></div>
          <div className="bg-white/5 rounded p-2"><div className="text-gray-500 mb-0.5">Away clean sheet</div><div className="text-white font-semibold">{a.awayCleanSheetProbability}%</div></div>
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <span className="text-xs text-gray-500">Confidence</span>
          <div className="flex-1"><ConfidenceMeter value={a.confidence} /></div>
          {a.riskLevel && <RiskBadge level={a.riskLevel} />}
        </div>
      </Section>

      {a.bttsAnalysis && (
        <Section title="BTTS Analysis">
          <p className="text-gray-300 text-sm">{a.bttsAnalysis}</p>
          {a.homeAttackVsAwayDefense && <p className="text-emerald-300 text-sm border-t border-white/10 pt-2 mt-2">{a.homeAttackVsAwayDefense}</p>}
          {a.awayAttackVsHomeDefense && <p className="text-blue-300 text-sm">{a.awayAttackVsHomeDefense}</p>}
          {a.h2hBTTSRate && <p className="text-amber-300 text-sm border-t border-white/10 pt-2 mt-2">H2H BTTS rate: {a.h2hBTTSRate}</p>}
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />
    </div>
  );
}

function ValueBetDisplay({ a }) {
  const recColor = {
    STRONG_VALUE: 'text-emerald-400 border-emerald-700/50 bg-emerald-900/30',
    GOOD_VALUE:   'text-blue-400    border-blue-700/50    bg-blue-900/30',
    SLIGHT_VALUE: 'text-amber-400   border-amber-700/50   bg-amber-900/30',
    NO_VALUE:     'text-gray-500    border-white/10       bg-white/5',
    AVOID:        'text-red-400     border-red-700/50     bg-red-950/20',
  };

  return (
    <div className="space-y-4">
      {a.valueBets?.map((vb, i) => (
        <div key={i} className={`glass-card p-4 border ${recColor[vb.recommendation] || recColor.NO_VALUE}`}>
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="font-semibold text-sm">{vb.market}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${recColor[vb.recommendation]}`}>{vb.recommendation?.replace('_', ' ')}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs mb-2">
            <div><div className="text-gray-500">Our prob</div><div className="text-white font-bold text-sm">{vb.ourProbability}%</div></div>
            <div><div className="text-gray-500">Bkm odds</div><div className="text-white font-bold text-sm">{vb.bookmakerOdds ?? 'N/A'}</div></div>
            <div><div className="text-gray-500">Edge</div><div className={`font-bold text-sm ${vb.edge > 0 ? 'text-emerald-400' : 'text-red-400'}`}>+{vb.edge}%</div></div>
          </div>
          <p className="text-gray-400 text-xs">{vb.reasoning}</p>
        </div>
      ))}

      {a.bestValueBet && (
        <Section title="Best Value Opportunity">
          <p className="text-gray-300 text-sm">{a.bestValueBet}</p>
          {a.kellyFraction && (
            <p className="text-amber-300 text-xs mt-1">Kelly fraction: {(a.kellyFraction * 100).toFixed(1)}% of bankroll</p>
          )}
        </Section>
      )}

      {a.overallAssessment && (
        <Section title="Overall Assessment">
          <p className="text-gray-300 text-sm">{a.overallAssessment}</p>
          <div className="flex items-center gap-3 pt-2 border-t border-white/10">
            <span className="text-xs text-gray-500">Confidence</span>
            <div className="flex-1"><ConfidenceMeter value={a.confidence} /></div>
            {a.riskLevel && <RiskBadge level={a.riskLevel} />}
          </div>
        </Section>
      )}
    </div>
  );
}

function AsianHandicapDisplay({ a }) {
  const verdictColor = { BACK: 'text-emerald-400', SKIP: 'text-gray-500', LAY: 'text-red-400' };
  const h = a.handicaps || {};
  const entries = [
    ['home_minus_1_5', 'Home -1.5'],
    ['home_minus_1',   'Home -1'],
    ['home_minus_0_5', 'Home -0.5'],
    ['level',          'Level / DNB'],
    ['away_plus_0_5',  'Away +0.5'],
    ['away_plus_1',    'Away +1'],
    ['away_plus_1_5',  'Away +1.5'],
  ];

  return (
    <div className="space-y-4">
      <Section title="Asian Handicap Markets">
        <div className="space-y-2">
          {entries.map(([key, label]) => {
            const val = h[key];
            if (!val) return null;
            const isRec = a.recommendedHandicap?.toLowerCase().includes(label.toLowerCase().split(' ')[1]);
            return (
              <div key={key} className={`flex items-center justify-between rounded-lg p-2 ${isRec ? 'bg-cyan-900/30 border border-cyan-700/40' : 'bg-white/5'}`}>
                <span className={`text-sm ${isRec ? 'text-cyan-300 font-semibold' : 'text-gray-300'}`}>{label} {isRec ? '⭐' : ''}</span>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-400">{val.probability}%</span>
                  <span className={`font-semibold ${verdictColor[val.verdict] || 'text-gray-400'}`}>{val.verdict}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <span className="text-xs text-gray-500">Confidence</span>
          <div className="flex-1"><ConfidenceMeter value={a.confidence} /></div>
          {a.riskLevel && <RiskBadge level={a.riskLevel} />}
        </div>
      </Section>

      {a.handicapRationale && (
        <Section title="Rationale">
          <p className="text-gray-300 text-sm">{a.handicapRationale}</p>
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />
    </div>
  );
}

function CleanSheetDisplay({ a }) {
  const bets = [
    { key: 'HOME_CLEAN_SHEET', label: 'Home Clean Sheet', prob: a.homeCleanSheetProbability },
    { key: 'AWAY_CLEAN_SHEET', label: 'Away Clean Sheet', prob: a.awayCleanSheetProbability },
    { key: 'NO_CLEAN_SHEET',   label: 'No Clean Sheet',   prob: a.neitherCleanSheetProbability },
    { key: 'BOTH_CLEAN_SHEET', label: 'Both Clean Sheets', prob: a.bothCleanSheetProbability },
  ];
  return (
    <div className="space-y-4">
      <Section title="Clean Sheet Markets">
        <div className="space-y-2">
          {bets.map(({ key, label, prob }) => (
            <div key={key} className={`rounded-lg p-2 ${a.bestBet === key ? 'bg-indigo-900/30 border border-indigo-700/40' : ''}`}>
              <ProbBar label={`${label}${a.bestBet === key ? ' ⭐' : ''}`} value={prob ?? 0} color={a.bestBet === key ? 'bg-indigo-500' : 'bg-gray-600'} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-2 mt-3 text-xs">
          <div className="bg-white/5 rounded p-2 text-center"><div className="text-gray-500 mb-0.5">Home Def</div><div className="text-white font-bold">{a.homeDefenseRating}/10</div></div>
          <div className="bg-white/5 rounded p-2 text-center"><div className="text-gray-500 mb-0.5">Away Def</div><div className="text-white font-bold">{a.awayDefenseRating}/10</div></div>
          <div className="bg-white/5 rounded p-2 text-center"><div className="text-gray-500 mb-0.5">Home Att</div><div className="text-white font-bold">{a.homeAttackThreatRating}/10</div></div>
          <div className="bg-white/5 rounded p-2 text-center"><div className="text-gray-500 mb-0.5">Away Att</div><div className="text-white font-bold">{a.awayAttackThreatRating}/10</div></div>
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <span className="text-xs text-gray-500">Confidence</span>
          <div className="flex-1"><ConfidenceMeter value={a.confidence} /></div>
          {a.riskLevel && <RiskBadge level={a.riskLevel} />}
        </div>
      </Section>

      {(a.homeDefensiveAnalysis || a.awayDefensiveAnalysis) && (
        <Section title="Defensive Analysis">
          {a.homeDefensiveAnalysis && <p className="text-gray-300 text-sm">{a.homeDefensiveAnalysis}</p>}
          {a.awayDefensiveAnalysis && <p className="text-blue-300 text-sm border-t border-white/10 pt-2 mt-2">{a.awayDefensiveAnalysis}</p>}
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />
    </div>
  );
}

function CornersDisplay({ a }) {
  const lines = [
    ['7.5', a.over75Prob, a.under75Prob],
    ['8.5', a.over85Prob, a.under85Prob],
    ['9.5', a.over95Prob, a.under95Prob],
    ['10.5', a.over105Prob, a.under105Prob],
    ['11.5', a.over115Prob, a.under115Prob],
  ];
  const bestLine = a.bestBet?.replace('OVER_', '').replace('UNDER_', '').replace('_', '.');

  return (
    <div className="space-y-4">
      <Section title="Corners Markets">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Expected total: <span className="text-white font-bold">{a.expectedTotalCorners}</span></span>
          <span>Home: {a.homeExpectedCorners} | Away: {a.awayExpectedCorners}</span>
        </div>
        <div className="space-y-2">
          {lines.map(([line, over, under]) => {
            const isBest = bestLine === line;
            return (
              <div key={line} className={`rounded-lg p-2 ${isBest ? 'bg-orange-900/30 border border-orange-700/40' : ''}`}>
                <div className="flex justify-between text-xs mb-1">
                  <span className={isBest ? 'text-orange-300 font-semibold' : 'text-gray-400'}>
                    {isBest ? `⭐ ${a.bestBet?.includes('OVER') ? 'Over' : 'Under'}` : 'Over'} {line} {isBest ? '' : `/ Under ${line}`}
                  </span>
                  <span className="text-gray-500">{over}% / {under}%</span>
                </div>
                <div className="flex gap-1 h-2">
                  <div className="bg-orange-600 rounded-l-full" style={{ width: `${over ?? 0}%` }} />
                  <div className="bg-gray-700 rounded-r-full" style={{ width: `${under ?? 0}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <span className="text-xs text-gray-500">First corner — Home: {a.firstCornerHomeProbability}% | Away: {a.firstCornerAwayProbability}%</span>
          {a.riskLevel && <RiskBadge level={a.riskLevel} />}
        </div>
      </Section>

      {a.cornersAnalysis && (
        <Section title="Corners Analysis">
          <p className="text-gray-300 text-sm">{a.cornersAnalysis}</p>
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />
    </div>
  );
}

function CardsDisplay({ a }) {
  const lines = [
    ['1.5', a.over15Prob, a.under15Prob],
    ['2.5', a.over25Prob, a.under25Prob],
    ['3.5', a.over35Prob, a.under35Prob],
    ['4.5', a.over45Prob, a.under45Prob],
  ];
  const bestLine = a.bestBet?.replace('OVER_', '').replace('UNDER_', '').replace('_', '.');

  return (
    <div className="space-y-4">
      <Section title="Cards Markets">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Expected cards: <span className="text-white font-bold">{a.expectedTotalCards}</span></span>
          <span>Red card probability: <span className="text-red-400 font-semibold">{a.redCardProbability}%</span></span>
        </div>
        <div className="space-y-2">
          {lines.map(([line, over, under]) => {
            const isBest = bestLine === line;
            return (
              <div key={line} className={`rounded-lg p-2 ${isBest ? 'bg-red-900/30 border border-red-700/40' : ''}`}>
                <div className="flex justify-between text-xs mb-1">
                  <span className={isBest ? 'text-red-300 font-semibold' : 'text-gray-400'}>
                    Over {line} / Under {line} {isBest ? '⭐' : ''}
                  </span>
                  <span className="text-gray-500">{over}% / {under}%</span>
                </div>
                <div className="flex gap-1 h-2">
                  <div className="bg-red-600 rounded-l-full" style={{ width: `${over ?? 0}%` }} />
                  <div className="bg-gray-700 rounded-r-full" style={{ width: `${under ?? 0}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10 text-xs text-gray-500">
          <span>First card — Home: {a.homeFirstCardProbability}% | Away: {a.awayFirstCardProbability}%</span>
          <span className={`ml-auto px-2 py-0.5 rounded-full border text-xs font-semibold ${a.rivalryFactor === 'HIGH' ? 'border-red-700/40 text-red-400' : a.rivalryFactor === 'MEDIUM' ? 'border-amber-700/40 text-amber-400' : 'border-white/10 text-gray-500'}`}>
            {a.rivalryFactor} rivalry
          </span>
        </div>
      </Section>

      {a.cardsAnalysis && (
        <Section title="Cards Analysis">
          <p className="text-gray-300 text-sm">{a.cardsAnalysis}</p>
        </Section>
      )}

      <KeyFactors factors={a.keyFactors} />
    </div>
  );
}

// --- Main component ---

const RENDERERS = {
  match_result:   MatchResultDisplay,
  over_under:     OverUnderDisplay,
  btts:           BTTSDisplay,
  value_bet:      ValueBetDisplay,
  asian_handicap: AsianHandicapDisplay,
  clean_sheet:    CleanSheetDisplay,
  corners:        CornersDisplay,
  cards:          CardsDisplay,
};

export default function AnalysisResult({ result }) {
  const Renderer = RENDERERS[result.mode];
  if (!Renderer) return <div className="text-gray-500 text-sm">Unknown analysis mode: {result.mode}</div>;

  return (
    <div className="space-y-4">
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-white">{result.match.homeTeam} vs {result.match.awayTeam}</div>
            <div className="text-xs text-gray-500 mt-0.5">
              {result.match.competition} {result.match.date && `· ${new Date(result.match.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Mode</div>
            <div className="text-xs font-semibold text-pitch-400">{result.modeInfo?.label}</div>
          </div>
        </div>
      </div>

      <Renderer a={result.analysis} />

      <div className="text-center text-xs text-gray-700 pt-2">
        Analysis generated {new Date(result.generatedAt).toLocaleString()} · ID: {result.predictionId?.slice(-8)}
      </div>

      <div className="glass-card p-3 border-amber-800/20 bg-amber-950/10">
        <p className="text-xs text-gray-600 text-center">
          For informational purposes only. Always gamble responsibly.
        </p>
      </div>
    </div>
  );
}
