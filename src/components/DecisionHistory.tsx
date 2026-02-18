import { Calendar, Tag, Clock, ChevronRight } from 'lucide-react';
import type { Decision } from '../lib/database.types';

interface DecisionHistoryProps {
  decisions: Decision[];
  onSelect: (decision: Decision) => void;
}

export function DecisionHistory({ decisions, onSelect }: DecisionHistoryProps) {
  if (decisions.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
        <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No decision history yet</p>
        <p className="text-gray-400 text-sm mt-1">Your past decisions will appear here</p>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      career: 'bg-blue-100 text-blue-800',
      relationship: 'bg-pink-100 text-pink-800',
      financial: 'bg-green-100 text-green-800',
      education: 'bg-purple-100 text-purple-800',
      health: 'bg-red-100 text-red-800',
      lifestyle: 'bg-yellow-100 text-yellow-800',
      general: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.general;
  };

  const getImportanceBadge = (importance: string) => {
    const badges: Record<string, string> = {
      critical: '🔴 Critical',
      high: '🟠 High',
      medium: '🟡 Medium',
      low: '🟢 Low'
    };
    return badges[importance] || importance;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5" />
        Recent Decisions
      </h3>
      <div className="space-y-3">
        {decisions.map((decision) => (
          <button
            key={decision.id}
            onClick={() => onSelect(decision)}
            className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all border border-gray-200 hover:border-blue-300 group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 mb-2 truncate group-hover:text-blue-600 transition-colors">
                  {decision.title}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                  {decision.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(decision.category)}`}>
                    <Tag className="w-3 h-3 inline mr-1" />
                    {decision.category}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">
                    {getImportanceBadge(decision.importance)}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    {new Date(decision.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 flex-shrink-0 transition-colors" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
