import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Clock,
  Target,
  ChevronRight,
  ChevronDown,
  ThumbsUp,
  ThumbsDown,
  Zap
} from 'lucide-react';
import type { Scenario } from '../lib/database.types';

interface ScenarioCardProps {
  scenario: Scenario;
  onExplore?: (scenarioId: string) => void;
  isExpanded?: boolean;
}

const RISK_COLORS = {
  very_low: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  low: 'bg-green-100 text-green-800 border-green-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  high: 'bg-orange-100 text-orange-800 border-orange-200',
  very_high: 'bg-red-100 text-red-800 border-red-200'
};

const RISK_ICONS = {
  very_low: '🟢',
  low: '🟡',
  medium: '🟠',
  high: '🔴',
  very_high: '⚠️'
};

export function ScenarioCard({ scenario, onExplore, isExpanded = false }: ScenarioCardProps) {
  const [expanded, setExpanded] = useState(isExpanded);

  const pros = Array.isArray(scenario.pros) ? scenario.pros : [];
  const cons = Array.isArray(scenario.cons) ? scenario.cons : [];
  const longTerm = Array.isArray(scenario.long_term_effects) ? scenario.long_term_effects : [];

  const isPositive = scenario.impact_score >= 6;
  const probabilityColor = scenario.probability >= 60 ? 'text-green-600' : scenario.probability >= 40 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden transition-all hover:shadow-xl hover:border-blue-200">
      <div
        className={`p-6 cursor-pointer ${isPositive ? 'bg-gradient-to-r from-green-50 to-emerald-50' : 'bg-gradient-to-r from-orange-50 to-red-50'}`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {isPositive ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-orange-600" />
              )}
              <h3 className="text-lg font-bold text-gray-900">{scenario.title}</h3>
            </div>
            <p className="text-gray-700 text-sm">{scenario.description}</p>
          </div>
          <button className="ml-4 p-2 hover:bg-white/50 rounded-lg transition-colors">
            {expanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-gray-700">
              Probability: <span className={probabilityColor}>{scenario.probability.toFixed(1)}%</span>
            </span>
          </div>

          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow-sm border ${RISK_COLORS[scenario.risk_level as keyof typeof RISK_COLORS]}`}>
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-semibold">
              Risk: {scenario.risk_level.replace('_', ' ')} {RISK_ICONS[scenario.risk_level as keyof typeof RISK_ICONS]}
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm">
            <Clock className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-gray-700">{scenario.timeline}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm">
            <Zap className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-semibold text-gray-700">
              Impact: {scenario.impact_score}/10
            </span>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="p-6 bg-white border-t border-gray-100 space-y-6 animate-fadeIn">
          {pros.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ThumbsUp className="w-5 h-5 text-green-600" />
                <h4 className="font-bold text-gray-900">Potential Benefits</h4>
              </div>
              <ul className="space-y-2">
                {pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="flex-1 capitalize">{String(pro)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {cons.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ThumbsDown className="w-5 h-5 text-red-600" />
                <h4 className="font-bold text-gray-900">Potential Drawbacks</h4>
              </div>
              <ul className="space-y-2">
                {cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-red-500 mt-1">✗</span>
                    <span className="flex-1 capitalize">{String(con)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {longTerm.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <h4 className="font-bold text-gray-900">Long-term Considerations</h4>
              </div>
              <ul className="space-y-2">
                {longTerm.map((effect, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-blue-500 mt-1">→</span>
                    <span className="flex-1 capitalize">{String(effect)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {onExplore && (
            <button
              onClick={() => onExplore(scenario.id)}
              className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] shadow-md"
            >
              Explore Branching Scenarios
            </button>
          )}
        </div>
      )}
    </div>
  );
}
