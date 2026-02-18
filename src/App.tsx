import { useState, useEffect } from 'react';
import { Brain, History, RefreshCw, Sparkles } from 'lucide-react';
import { DecisionInput } from './components/DecisionInput';
import { ScenarioCard } from './components/ScenarioCard';
import { FlowchartVisualization } from './components/FlowchartVisualization';
import { RiskAnalysis } from './components/RiskAnalysis';
import { DecisionHistory } from './components/DecisionHistory';
import { ScenarioComparison } from './components/ScenarioComparison';
import { ProbabilityChart } from './components/ProbabilityChart';
import { supabase } from './lib/supabase';
import { simulateOutcomes, generateBranchScenarios } from './lib/aiSimulator';
import type { Decision, Scenario, InsertDecision } from './lib/database.types';

function App() {
  const [currentDecision, setCurrentDecision] = useState<Decision | null>(null);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    loadRecentDecisions();
  }, []);

  const loadRecentDecisions = async () => {
    try {
      const { data, error } = await supabase
        .from('decisions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      if (data) setDecisions(data);
    } catch (error) {
      console.error('Error loading decisions:', error);
    }
  };

  const handleSubmitDecision = async (decisionData: InsertDecision) => {
    setIsLoading(true);
    try {
      const { data: decision, error: decisionError } = await supabase
        .from('decisions')
        .insert(decisionData)
        .select()
        .single();

      if (decisionError) throw decisionError;

      const simulatedScenarios = simulateOutcomes(decision, {
        numScenarios: 5,
        includeExtreme: true
      });

      const scenariosToInsert = simulatedScenarios.map(s => ({
        ...s,
        decision_id: decision.id
      }));

      const { data: insertedScenarios, error: scenariosError } = await supabase
        .from('scenarios')
        .insert(scenariosToInsert)
        .select();

      if (scenariosError) throw scenariosError;

      setCurrentDecision(decision);
      setScenarios(insertedScenarios || []);
      await loadRecentDecisions();
    } catch (error) {
      console.error('Error creating decision:', error);
      alert('Failed to create decision. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadDecision = async (decision: Decision) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('scenarios')
        .select('*')
        .eq('decision_id', decision.id)
        .order('created_at', { ascending: true });

      if (error) throw error;

      setCurrentDecision(decision);
      setScenarios(data || []);
      setShowHistory(false);
      setSelectedScenario(null);
    } catch (error) {
      console.error('Error loading decision:', error);
      alert('Failed to load decision. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExploreBranch = async (scenarioId: string) => {
    if (!currentDecision) return;

    setIsLoading(true);
    try {
      const parentScenario = scenarios.find(s => s.id === scenarioId);
      if (!parentScenario) return;

      const branchScenarios = generateBranchScenarios(parentScenario, currentDecision);

      const scenariosToInsert = branchScenarios.map(s => ({
        ...s,
        decision_id: currentDecision.id,
        parent_scenario_id: scenarioId
      }));

      const { data: insertedScenarios, error } = await supabase
        .from('scenarios')
        .insert(scenariosToInsert)
        .select();

      if (error) throw error;

      setScenarios([...scenarios, ...(insertedScenarios || [])]);
    } catch (error) {
      console.error('Error generating branch scenarios:', error);
      alert('Failed to generate branch scenarios. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setCurrentDecision(null);
    setScenarios([]);
    setSelectedScenario(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12 animate-fadeIn">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-4 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg animate-float">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            AI Life Decision Simulator
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore possible outcomes, analyze risks, and visualize the future paths of your important life decisions
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 hover:border-blue-300"
            >
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">{showHistory ? 'Hide' : 'Show'} History</span>
            </button>
            {currentDecision && (
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 hover:border-purple-300"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="text-sm font-medium">New Decision</span>
              </button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            {!currentDecision ? (
              <DecisionInput onSubmit={handleSubmitDecision} isLoading={isLoading} />
            ) : (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentDecision.title}</h2>
                      <p className="text-gray-600">{currentDecision.description}</p>
                    </div>
                    <Sparkles className="w-6 h-6 text-yellow-500 flex-shrink-0 animate-pulse" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {currentDecision.category}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                      {currentDecision.importance} importance
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {currentDecision.time_horizon} term
                    </span>
                  </div>
                </div>

                <FlowchartVisualization
                  scenarios={scenarios}
                  onScenarioClick={setSelectedScenario}
                />

                <RiskAnalysis scenarios={scenarios} />

                <ProbabilityChart scenarios={scenarios} />

                {scenarios.filter(s => !s.parent_scenario_id).length >= 2 && (
                  <ScenarioComparison scenarios={scenarios} />
                )}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {showHistory && <DecisionHistory decisions={decisions} onSelect={handleLoadDecision} />}

            {selectedScenario && (
              <div className="animate-slideIn">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  Selected Scenario
                </h3>
                <ScenarioCard
                  scenario={selectedScenario}
                  onExplore={handleExploreBranch}
                  isExpanded={true}
                />
              </div>
            )}
          </div>
        </div>

        {scenarios.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              All Scenarios
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scenarios.filter(s => !s.parent_scenario_id).map((scenario) => (
                <ScenarioCard
                  key={scenario.id}
                  scenario={scenario}
                  onExplore={handleExploreBranch}
                />
              ))}
            </div>
          </div>
        )}

        <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p className="mb-2">
            Created with precision by <span className="font-bold text-blue-600">Achref Rhouma</span>
          </p>
          <p className="text-sm">
            Open source under MIT License • Powered by AI simulation technology
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
