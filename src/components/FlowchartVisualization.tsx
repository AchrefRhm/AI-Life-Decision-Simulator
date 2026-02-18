import { useMemo } from 'react';
import { GitBranch, Circle } from 'lucide-react';
import type { Scenario } from '../lib/database.types';

interface FlowchartVisualizationProps {
  scenarios: Scenario[];
  onScenarioClick?: (scenario: Scenario) => void;
}

export function FlowchartVisualization({ scenarios, onScenarioClick }: FlowchartVisualizationProps) {
  const { rootScenarios, childScenarios } = useMemo(() => {
    const root = scenarios.filter(s => !s.parent_scenario_id);
    const children = scenarios.filter(s => s.parent_scenario_id);
    return { rootScenarios: root, childScenarios: children };
  }, [scenarios]);

  const getChildrenForScenario = (scenarioId: string) => {
    return childScenarios.filter(s => s.parent_scenario_id === scenarioId);
  };

  const getRiskColor = (riskLevel: string) => {
    const colors = {
      very_low: 'bg-emerald-500',
      low: 'bg-green-500',
      medium: 'bg-yellow-500',
      high: 'bg-orange-500',
      very_high: 'bg-red-500'
    };
    return colors[riskLevel as keyof typeof colors] || 'bg-gray-500';
  };

  const getImpactSize = (impactScore: number) => {
    if (impactScore >= 8) return 'w-20 h-20';
    if (impactScore >= 6) return 'w-16 h-16';
    if (impactScore >= 4) return 'w-14 h-14';
    return 'w-12 h-12';
  };

  if (scenarios.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
        <GitBranch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No scenarios to visualize yet</p>
        <p className="text-gray-400 text-sm mt-2">Generate scenarios to see the decision tree</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
          <GitBranch className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Decision Tree</h2>
          <p className="text-gray-600 text-sm">Interactive scenario flow visualization</p>
        </div>
      </div>

      <div className="overflow-x-auto pb-4">
        <div className="min-w-max">
          <div className="flex items-start justify-center gap-8">
            <div className="flex items-center justify-center">
              <div className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-bold shadow-lg">
                Your Decision
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-0.5 bg-gray-300"></div>
            </div>

            <div className="flex flex-col gap-6">
              {rootScenarios.map((scenario, idx) => {
                const children = getChildrenForScenario(scenario.id);
                const hasChildren = children.length > 0;

                return (
                  <div key={scenario.id} className="flex items-center gap-4 group">
                    <div className="relative">
                      <button
                        onClick={() => onScenarioClick?.(scenario)}
                        className={`${getImpactSize(scenario.impact_score)} ${getRiskColor(scenario.risk_level)} rounded-full flex items-center justify-center text-white font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-110 cursor-pointer relative`}
                        title={scenario.title}
                      >
                        <span className="text-sm">{idx + 1}</span>
                        {hasChildren && (
                          <Circle className="absolute -right-1 -top-1 w-4 h-4 text-purple-500 fill-purple-500 animate-pulse" />
                        )}
                      </button>

                      <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl">
                        <div className="font-semibold mb-1">{scenario.title}</div>
                        <div className="text-xs text-gray-300">
                          {scenario.probability.toFixed(1)}% probability • Impact: {scenario.impact_score}/10
                        </div>
                      </div>
                    </div>

                    {hasChildren && (
                      <>
                        <div className="w-8 h-0.5 bg-purple-300"></div>
                        <div className="flex flex-col gap-3">
                          {children.map((child, childIdx) => (
                            <button
                              key={child.id}
                              onClick={() => onScenarioClick?.(child)}
                              className={`${getImpactSize(child.impact_score - 1)} ${getRiskColor(child.risk_level)} rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md hover:shadow-lg transition-all transform hover:scale-110 cursor-pointer opacity-80 hover:opacity-100`}
                              title={child.title}
                            >
                              {idx + 1}.{childIdx + 1}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Very Low Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Low Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Medium Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
            <span className="text-xs text-gray-600">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Very High Risk</span>
          </div>
        </div>
      </div>
    </div>
  );
}
