export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      decisions: {
        Row: {
          id: string;
          title: string;
          description: string;
          category: string;
          importance: string;
          time_horizon: string;
          created_at: string;
          user_id: string | null;
          is_public: boolean;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          category?: string;
          importance?: string;
          time_horizon?: string;
          created_at?: string;
          user_id?: string | null;
          is_public?: boolean;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          category?: string;
          importance?: string;
          time_horizon?: string;
          created_at?: string;
          user_id?: string | null;
          is_public?: boolean;
        };
      };
      scenarios: {
        Row: {
          id: string;
          decision_id: string;
          title: string;
          description: string;
          probability: number;
          risk_level: string;
          timeline: string;
          impact_score: number;
          pros: Json;
          cons: Json;
          long_term_effects: Json;
          parent_scenario_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          decision_id: string;
          title: string;
          description: string;
          probability?: number;
          risk_level?: string;
          timeline?: string;
          impact_score?: number;
          pros?: Json;
          cons?: Json;
          long_term_effects?: Json;
          parent_scenario_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          decision_id?: string;
          title?: string;
          description?: string;
          probability?: number;
          risk_level?: string;
          timeline?: string;
          impact_score?: number;
          pros?: Json;
          cons?: Json;
          long_term_effects?: Json;
          parent_scenario_id?: string | null;
          created_at?: string;
        };
      };
    };
  };
}

export type Decision = Database['public']['Tables']['decisions']['Row'];
export type Scenario = Database['public']['Tables']['scenarios']['Row'];
export type InsertDecision = Database['public']['Tables']['decisions']['Insert'];
export type InsertScenario = Database['public']['Tables']['scenarios']['Insert'];
