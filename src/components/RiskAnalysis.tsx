import { useMemo } from 'react';
import { AlertTriangle, TrendingUp, BarChart3, PieChart } from 'lucide-react';
import type { Scenario } from '../lib/database.types';

interface RiskAnalysisProps {
  scenarios: Scenario[];
}

export function RiskAnalysis({ scenarios }: RiskAnalysisProps) {
  const analysis = useMemo(() => {
    if (scenarios.length === 0) {
      return {
        avgProbability: 0,
        avgImpact: 0,
        riskDistribution: {},
        recommendation: 'Generate scenarios to see risk analysis'
      };
    }

    const avgProbability = scenarios.reduce((sum, s) => sum + s.probability, 0) / scenarios.length;
    const avgImpact = scenarios.reduce((sum, s) => sum + s.impact_score, 0) / scenarios.length;

    const riskDistribution = scenarios.reduce((acc, s) => {
      acc[s.risk_level] = (acc[s.risk_level] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    let recommendation = '';
    if (avgImpact >= 7 && avgProbability >= 60) {
      recommendation = 'High potential for positive outcomes. Proceed with confidence while maintaining awareness of risks.';
    } else if (avgImpact >= 5 && avgProbability >= 40) {
      recommendation = 'Moderate potential with balanced risk. Consider contingency plans and milestone reviews.';
    } else if (avgImpact < 5) {
      recommendation = 'Lower expected impact. Evaluate if this decision aligns with your priorities and goals.';
    } else {
      recommendation = 'Mixed outcomes possible. Gather more information and consider expert consultation.';
    }

    return {
      avgProbability,
      avgImpact,
      riskDistribution,
      recommendation
    };
  }, [scenarios]);

  const getRiskLabel = (key: string): string => {
    return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getRiskColor = (key: string): string => {
    const colors = {
      very_low: 'bg-emerald-500',
      low: 'bg-green-500',
      medium: 'bg-yellow-500',
      high: 'bg-orange-500',
      very_high: 'bg-red-500'
    };
    return colors[key as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Risk Analysis</h2>
          <p className="text-gray-600 text-sm">Comprehensive evaluation of decision outcomes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-100">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Avg. Probability</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {analysis.avgProbability.toFixed(1)}%
          </p>
          <p className="text-sm text-gray-600 mt-2">Expected likelihood of outcomes</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-100">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Avg. Impact</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">
            {analysis.avgImpact.toFixed(1)}/10
          </p>
          <p className="text-sm text-gray-600 mt-2">Expected impact magnitude</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-100">
          <div className="flex items-center gap-3 mb-2">
            <PieChart className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-gray-900">Total Scenarios</h3>
          </div>
          <p className="text-3xl font-bold text-green-600">{scenarios.length}</p>
          <p className="text-sm text-gray-600 mt-2">Unique outcome pathways</p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Risk Distribution</h3>
        <div className="space-y-3">
          {Object.entries(analysis.riskDistribution).map(([risk, count]) => {
            const percentage = (count / scenarios.length) * 100;
            return (
              <div key={risk} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">{getRiskLabel(risk)}</span>
                  <span className="text-gray-600">
                    {count} scenario{count !== 1 ? 's' : ''} ({percentage.toFixed(0)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full ${getRiskColor(risk)} transition-all duration-500 ease-out`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-100">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-blue-600" />
          AI Recommendation
        </h3>
        <p className="text-gray-700 leading-relaxed">{analysis.recommendation}</p>
      </div>
    </div>
  );
}
