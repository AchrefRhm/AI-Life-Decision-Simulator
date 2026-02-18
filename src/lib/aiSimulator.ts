import type { Decision, InsertScenario } from './database.types';

interface SimulationConfig {
  numScenarios?: number;
  depthLevel?: number;
  includeExtreme?: boolean;
}

const RISK_FACTORS = {
  career: ['market volatility', 'skill mismatch', 'economic downturn', 'industry disruption'],
  relationship: ['communication issues', 'life goals misalignment', 'external pressures', 'personal growth'],
  financial: ['market risk', 'liquidity issues', 'inflation', 'opportunity cost'],
  education: ['time commitment', 'financial burden', 'career relevance', 'learning curve'],
  health: ['side effects', 'cost', 'time investment', 'lifestyle changes'],
  lifestyle: ['adaptability', 'social impact', 'financial implications', 'long-term sustainability'],
  general: ['uncertainty', 'resource allocation', 'timing', 'reversibility']
};

const POSITIVE_OUTCOMES = {
  career: ['increased earnings', 'skill development', 'network expansion', 'job satisfaction', 'career advancement'],
  relationship: ['emotional fulfillment', 'personal growth', 'shared experiences', 'mutual support', 'life partnership'],
  financial: ['wealth accumulation', 'financial security', 'passive income', 'investment returns', 'debt freedom'],
  education: ['knowledge gain', 'credential acquisition', 'career opportunities', 'personal development', 'networking'],
  health: ['improved wellbeing', 'increased energy', 'longevity', 'quality of life', 'disease prevention'],
  lifestyle: ['happiness', 'work-life balance', 'personal fulfillment', 'new experiences', 'stress reduction'],
  general: ['positive change', 'new opportunities', 'personal satisfaction', 'goal achievement', 'growth']
};

const NEGATIVE_OUTCOMES = {
  career: ['income loss', 'stress increase', 'skill obsolescence', 'limited growth', 'job insecurity'],
  relationship: ['emotional distress', 'time drain', 'conflict', 'loss of independence', 'lifestyle compromise'],
  financial: ['capital loss', 'debt accumulation', 'reduced liquidity', 'missed opportunities', 'financial stress'],
  education: ['opportunity cost', 'debt burden', 'time waste', 'outdated knowledge', 'overqualification'],
  health: ['adverse effects', 'financial burden', 'time commitment', 'limited results', 'stress'],
  lifestyle: ['regret', 'financial strain', 'social isolation', 'reduced flexibility', 'burnout'],
  general: ['negative impact', 'resource waste', 'missed alternatives', 'stress', 'complications']
};

function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function generateScenarioTitle(decision: Decision, isPositive: boolean, index: number): string {
  const outcomeType = isPositive ? 'Success' : 'Challenge';
  const variations = [
    `${outcomeType}: ${decision.title} Leads to ${isPositive ? 'Growth' : 'Obstacles'}`,
    `The ${isPositive ? 'Optimistic' : 'Cautious'} Path`,
    `Scenario ${String.fromCharCode(65 + index)}: ${isPositive ? 'Favorable' : 'Difficult'} Outcome`,
    `${isPositive ? 'Best' : 'Worst'} Case: ${decision.title}`,
    `${decision.title} - ${isPositive ? 'Positive' : 'Negative'} Timeline`
  ];
  return variations[index % variations.length];
}

function calculateRiskLevel(importance: string, timeHorizon: string, probability: number): string {
  let riskScore = 0;

  if (importance === 'critical') riskScore += 3;
  else if (importance === 'high') riskScore += 2;
  else if (importance === 'medium') riskScore += 1;

  if (timeHorizon === 'long') riskScore += 2;
  else if (timeHorizon === 'medium') riskScore += 1;

  if (probability < 30) riskScore += 2;
  else if (probability < 50) riskScore += 1;

  if (riskScore >= 5) return 'very_high';
  if (riskScore >= 4) return 'high';
  if (riskScore >= 2) return 'medium';
  if (riskScore >= 1) return 'low';
  return 'very_low';
}

function generateTimeline(timeHorizon: string, index: number): string {
  const timelines = {
    short: ['1-3 months', '3-6 months', 'Within 6 months', 'Immediate term'],
    medium: ['6-12 months', '1-2 years', 'Within 2 years', 'Medium term'],
    long: ['2-5 years', '5-10 years', 'Over 10 years', 'Long term']
  };

  const options = timelines[timeHorizon as keyof typeof timelines] || timelines.medium;
  return options[index % options.length];
}

export function simulateOutcomes(decision: Decision, config: SimulationConfig = {}): Omit<InsertScenario, 'decision_id'>[] {
  const {
    numScenarios = 5,
    depthLevel = 1,
    includeExtreme = true
  } = config;

  const scenarios: Omit<InsertScenario, 'decision_id'>[] = [];
  const category = decision.category as keyof typeof RISK_FACTORS;
  const risks = RISK_FACTORS[category] || RISK_FACTORS.general;
  const positives = POSITIVE_OUTCOMES[category] || POSITIVE_OUTCOMES.general;
  const negatives = NEGATIVE_OUTCOMES[category] || NEGATIVE_OUTCOMES.general;

  for (let i = 0; i < numScenarios; i++) {
    const isPositive = i < Math.ceil(numScenarios / 2);
    const probability = includeExtreme
      ? (isPositive ? 60 + Math.random() * 30 : 20 + Math.random() * 40)
      : 40 + Math.random() * 40;

    const impactScore = isPositive
      ? Math.floor(6 + Math.random() * 4)
      : Math.floor(3 + Math.random() * 4);

    const pros = isPositive
      ? getRandomElements(positives, 4 + Math.floor(Math.random() * 2))
      : getRandomElements(positives, 1 + Math.floor(Math.random() * 2));

    const cons = isPositive
      ? getRandomElements(negatives, 1 + Math.floor(Math.random() * 2))
      : getRandomElements(negatives, 4 + Math.floor(Math.random() * 2));

    const longTermEffects = [
      ...getRandomElements(risks, 2),
      ...(isPositive ? ['sustained growth', 'compounding benefits'] : ['persistent challenges', 'recovery time needed'])
    ];

    const riskLevel = calculateRiskLevel(decision.importance, decision.time_horizon, probability);
    const timeline = generateTimeline(decision.time_horizon, i);

    scenarios.push({
      title: generateScenarioTitle(decision, isPositive, i),
      description: `This scenario explores ${isPositive ? 'a favorable outcome' : 'potential challenges'} of your decision. ${
        isPositive
          ? 'Key success factors include proper planning, resource allocation, and timing.'
          : 'Risk mitigation strategies and contingency planning will be crucial.'
      }`,
      probability: Math.round(probability * 100) / 100,
      risk_level: riskLevel,
      timeline,
      impact_score: impactScore,
      pros: JSON.stringify(pros),
      cons: JSON.stringify(cons),
      long_term_effects: JSON.stringify(longTermEffects),
      parent_scenario_id: null
    });
  }

  return scenarios;
}

export function generateBranchScenarios(
  parentScenario: Omit<InsertScenario, 'decision_id'>,
  decision: Decision
): Omit<InsertScenario, 'decision_id'>[] {
  const branches: Omit<InsertScenario, 'decision_id'>[] = [];
  const isParentPositive = parentScenario.impact_score > 5;

  const branchCount = 3;

  for (let i = 0; i < branchCount; i++) {
    const probability = parentScenario.probability * (0.7 + Math.random() * 0.25);
    const impactAdjustment = Math.floor((Math.random() - 0.5) * 2);
    const newImpact = Math.max(1, Math.min(10, parentScenario.impact_score + impactAdjustment));

    const category = decision.category as keyof typeof POSITIVE_OUTCOMES;
    const positives = POSITIVE_OUTCOMES[category] || POSITIVE_OUTCOMES.general;
    const negatives = NEGATIVE_OUTCOMES[category] || NEGATIVE_OUTCOMES.general;

    branches.push({
      title: `Follow-up: ${isParentPositive ? 'Capitalizing' : 'Recovering'} (Option ${i + 1})`,
      description: `Building on the previous outcome, this path focuses on ${
        isParentPositive ? 'maximizing gains and sustaining momentum' : 'mitigation and course correction'
      }.`,
      probability: Math.round(probability * 100) / 100,
      risk_level: parentScenario.risk_level,
      timeline: parentScenario.timeline,
      impact_score: newImpact,
      pros: JSON.stringify(getRandomElements(positives, 2 + Math.floor(Math.random() * 2))),
      cons: JSON.stringify(getRandomElements(negatives, 2 + Math.floor(Math.random() * 2))),
      long_term_effects: JSON.stringify([
        `Continues from previous scenario`,
        ...getRandomElements(
          isParentPositive ? ['sustained success', 'expanded opportunities'] : ['gradual improvement', 'lessons learned'],
          2
        )
      ]),
      parent_scenario_id: null
    });
  }

  return branches;
}
