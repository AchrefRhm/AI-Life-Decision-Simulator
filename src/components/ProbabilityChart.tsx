import { useMemo } from 'react';
import { BarChart2, TrendingUp } from 'lucide-react';
import type { Scenario } from '../lib/database.types';

interface ProbabilityChartProps {
  scenarios: Scenario[];
}

export function ProbabilityChart({ scenarios }: ProbabilityChartProps) {
  const chartData = useMemo(() => {
    const rootScenarios = scenarios.filter(s => !s.parent_scenario_id);
    if (rootScenarios.length === 0) return [];

    const maxProbability = Math.max(...rootScenarios.map(s => s.probability));

    return rootScenarios.map(s => ({
      ...s,
      heightPercentage: (s.probability / maxProbability) * 100
    }));
  }, [scenarios]);

  if (chartData.length === 0) {
    return null;
  }

  const getBarColor = (probability: number) => {
    if (probability >= 70) return 'bg-gradient-to-t from-green-500 to-emerald-400';
    if (probability >= 50) return 'bg-gradient-to-t from-blue-500 to-cyan-400';
    if (probability >= 30) return 'bg-gradient-to-t from-yellow-500 to-orange-400';
    return 'bg-gradient-to-t from-orange-500 to-red-400';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl">
          <BarChart2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Probability Distribution</h2>
          <p className="text-gray-600 text-sm">Visual comparison of scenario likelihoods</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-end justify-around gap-4 h-64 bg-gradient-to-b from-gray-50 to-white rounded-xl p-6 border border-gray-200">
          {chartData.map((item, index) => (
            <div key={item.id} className="flex flex-col items-center gap-2 flex-1 group">
              <div className="relative w-full flex items-end justify-center h-full">
                <div
                  className={`w-full max-w-[80px] ${getBarColor(item.probability)} rounded-t-lg transition-all duration-500 ease-out hover:scale-105 cursor-pointer shadow-lg group-hover:shadow-xl relative overflow-hidden`}
                  style={{ height: `${item.heightPercentage}%` }}
                >
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                </div>
                <div className="absolute -top-8 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                  {item.probability.toFixed(1)}%
                </div>
              </div>
              <div className="text-center w-full">
                <div className="text-xs font-semibold text-gray-600 truncate max-w-[100px]">
                  Scenario {index + 1}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {item.probability.toFixed(0)}%
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2 px-3 py-2 bg-green-50 rounded-lg border border-green-200">
            <div className="w-4 h-4 bg-gradient-to-t from-green-500 to-emerald-400 rounded"></div>
            <span className="text-xs font-medium text-gray-700">High (70%+)</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200">
            <div className="w-4 h-4 bg-gradient-to-t from-blue-500 to-cyan-400 rounded"></div>
            <span className="text-xs font-medium text-gray-700">Good (50-69%)</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="w-4 h-4 bg-gradient-to-t from-yellow-500 to-orange-400 rounded"></div>
            <span className="text-xs font-medium text-gray-700">Medium (30-49%)</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-red-50 rounded-lg border border-red-200">
            <div className="w-4 h-4 bg-gradient-to-t from-orange-500 to-red-400 rounded"></div>
            <span className="text-xs font-medium text-gray-700">Low (&lt;30%)</span>
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200">
          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan-600" />
            Key Insights
          </h3>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>
              Most likely outcome:{' '}
              <span className="font-semibold text-cyan-700">
                {chartData.reduce((max, item) => item.probability > max.probability ? item : max).probability.toFixed(1)}%
              </span>
            </li>
            <li>
              Average probability:{' '}
              <span className="font-semibold text-cyan-700">
                {(chartData.reduce((sum, item) => sum + item.probability, 0) / chartData.length).toFixed(1)}%
              </span>
            </li>
            <li>
              Range:{' '}
              <span className="font-semibold text-cyan-700">
                {Math.min(...chartData.map(s => s.probability)).toFixed(0)}% -{' '}
                {Math.max(...chartData.map(s => s.probability)).toFixed(0)}%
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
