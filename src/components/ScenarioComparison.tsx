import { useState } from 'react';
import { Scale, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import type { Scenario } from '../lib/database.types';

interface ScenarioComparisonProps {
  scenarios: Scenario[];
}

export function ScenarioComparison({ scenarios }: ScenarioComparisonProps) {
  const [selectedA, setSelectedA] = useState<string>('');
  const [selectedB, setSelectedB] = useState<string>('');

  const scenarioA = scenarios.find(s => s.id === selectedA);
  const scenarioB = scenarios.find(s => s.id === selectedB);

  const rootScenarios = scenarios.filter(s => !s.parent_scenario_id);

  if (rootScenarios.length < 2) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
        <Scale className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">Need at least 2 scenarios to compare</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl">
          <Scale className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Compare Scenarios</h2>
          <p className="text-gray-600 text-sm">Side-by-side comparison of outcomes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Scenario A</label>
          <select
            value={selectedA}
            onChange={(e) => setSelectedA(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="">Select a scenario...</option>
            {rootScenarios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Scenario B</label>
          <select
            value={selectedB}
            onChange={(e) => setSelectedB(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value="">Select a scenario...</option>
            {rootScenarios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {scenarioA && scenarioB && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 className="font-bold text-lg text-gray-900 mb-4">{scenarioA.title}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Probability</span>
                  <span className="font-bold text-blue-600">{scenarioA.probability.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Impact Score</span>
                  <span className="font-bold text-blue-600">{scenarioA.impact_score}/10</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Risk Level</span>
                  <span className="font-bold text-blue-600 capitalize">{scenarioA.risk_level.replace('_', ' ')}</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
              <h3 className="font-bold text-lg text-gray-900 mb-4">{scenarioB.title}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Probability</span>
                  <span className="font-bold text-purple-600">{scenarioB.probability.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Impact Score</span>
                  <span className="font-bold text-purple-600">{scenarioB.impact_score}/10</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Risk Level</span>
                  <span className="font-bold text-purple-600 capitalize">{scenarioB.risk_level.replace('_', ' ')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 via-white to-purple-50 rounded-xl p-6 border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ArrowRight className="w-5 h-5" />
              Key Differences
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Scenario A Advantages
                </h5>
                <ul className="space-y-2">
                  {scenarioA.probability > scenarioB.probability && (
                    <li className="text-sm text-gray-700">✓ Higher probability of occurrence</li>
                  )}
                  {scenarioA.impact_score > scenarioB.impact_score && (
                    <li className="text-sm text-gray-700">✓ Greater potential impact</li>
                  )}
                  {Array.isArray(scenarioA.pros) && scenarioA.pros.length > (Array.isArray(scenarioB.pros) ? scenarioB.pros.length : 0) && (
                    <li className="text-sm text-gray-700">✓ More identified benefits</li>
                  )}
                </ul>
              </div>

              <div>
                <h5 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Scenario B Advantages
                </h5>
                <ul className="space-y-2">
                  {scenarioB.probability > scenarioA.probability && (
                    <li className="text-sm text-gray-700">✓ Higher probability of occurrence</li>
                  )}
                  {scenarioB.impact_score > scenarioA.impact_score && (
                    <li className="text-sm text-gray-700">✓ Greater potential impact</li>
                  )}
                  {Array.isArray(scenarioB.pros) && scenarioB.pros.length > (Array.isArray(scenarioA.pros) ? scenarioA.pros.length : 0) && (
                    <li className="text-sm text-gray-700">✓ More identified benefits</li>
                  )}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-200">
            <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-orange-600" />
              Recommendation
            </h4>
            <p className="text-gray-700">
              {scenarioA.probability > scenarioB.probability && scenarioA.impact_score >= scenarioB.impact_score
                ? `Scenario A appears more favorable with higher probability (${scenarioA.probability.toFixed(1)}% vs ${scenarioB.probability.toFixed(1)}%) and comparable or better impact.`
                : scenarioB.probability > scenarioA.probability && scenarioB.impact_score >= scenarioA.impact_score
                ? `Scenario B appears more favorable with higher probability (${scenarioB.probability.toFixed(1)}% vs ${scenarioA.probability.toFixed(1)}%) and comparable or better impact.`
                : 'Both scenarios have distinct trade-offs. Consider your risk tolerance and priorities when making your decision.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
