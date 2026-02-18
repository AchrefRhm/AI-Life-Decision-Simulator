/*
  # AI Life Decision Simulator Database Schema

  1. New Tables
    - `decisions`
      - `id` (uuid, primary key) - Unique identifier for each decision
      - `title` (text) - Title of the decision
      - `description` (text) - Detailed description of the decision
      - `category` (text) - Category (career, relationship, financial, education, health, lifestyle)
      - `importance` (text) - Importance level (low, medium, high, critical)
      - `time_horizon` (text) - Time frame for decision impact (short, medium, long)
      - `created_at` (timestamptz) - When the decision was created
      - `user_id` (uuid) - Reference to auth.users (for future auth implementation)
      - `is_public` (boolean) - Whether the decision is publicly viewable
    
    - `scenarios`
      - `id` (uuid, primary key) - Unique identifier for each scenario
      - `decision_id` (uuid) - Foreign key to decisions table
      - `title` (text) - Title of the scenario
      - `description` (text) - Detailed description of the outcome
      - `probability` (decimal) - Probability percentage (0-100)
      - `risk_level` (text) - Risk level (very_low, low, medium, high, very_high)
      - `timeline` (text) - When this outcome might occur
      - `impact_score` (integer) - Impact score (1-10)
      - `pros` (jsonb) - Array of positive aspects
      - `cons` (jsonb) - Array of negative aspects
      - `long_term_effects` (jsonb) - Array of long-term effects
      - `parent_scenario_id` (uuid) - For branching scenarios (nullable)
      - `created_at` (timestamptz) - When the scenario was generated

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (for public decisions)
    - Add policies for authenticated users to manage their own data
*/

-- Create decisions table
CREATE TABLE IF NOT EXISTS decisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL DEFAULT 'general',
  importance text NOT NULL DEFAULT 'medium',
  time_horizon text NOT NULL DEFAULT 'medium',
  created_at timestamptz DEFAULT now(),
  user_id uuid,
  is_public boolean DEFAULT true
);

-- Create scenarios table
CREATE TABLE IF NOT EXISTS scenarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  decision_id uuid NOT NULL REFERENCES decisions(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  probability decimal(5,2) NOT NULL DEFAULT 50.0,
  risk_level text NOT NULL DEFAULT 'medium',
  timeline text NOT NULL DEFAULT 'medium_term',
  impact_score integer NOT NULL DEFAULT 5,
  pros jsonb DEFAULT '[]'::jsonb,
  cons jsonb DEFAULT '[]'::jsonb,
  long_term_effects jsonb DEFAULT '[]'::jsonb,
  parent_scenario_id uuid REFERENCES scenarios(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_decisions_created_at ON decisions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_decisions_category ON decisions(category);
CREATE INDEX IF NOT EXISTS idx_scenarios_decision_id ON scenarios(decision_id);
CREATE INDEX IF NOT EXISTS idx_scenarios_parent_id ON scenarios(parent_scenario_id);

-- Enable Row Level Security
ALTER TABLE decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE scenarios ENABLE ROW LEVEL SECURITY;

-- Policies for decisions table
CREATE POLICY "Public decisions are viewable by everyone"
  ON decisions FOR SELECT
  USING (is_public = true);

CREATE POLICY "Anyone can insert decisions"
  ON decisions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their own decisions"
  ON decisions FOR UPDATE
  USING (user_id IS NULL OR user_id = auth.uid())
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());

CREATE POLICY "Users can delete their own decisions"
  ON decisions FOR DELETE
  USING (user_id IS NULL OR user_id = auth.uid());

-- Policies for scenarios table
CREATE POLICY "Scenarios are viewable if parent decision is public"
  ON scenarios FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM decisions
      WHERE decisions.id = scenarios.decision_id
      AND decisions.is_public = true
    )
  );

CREATE POLICY "Anyone can insert scenarios"
  ON scenarios FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update scenarios for public decisions"
  ON scenarios FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM decisions
      WHERE decisions.id = scenarios.decision_id
      AND (decisions.is_public = true OR decisions.user_id IS NULL OR decisions.user_id = auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM decisions
      WHERE decisions.id = scenarios.decision_id
      AND (decisions.is_public = true OR decisions.user_id IS NULL OR decisions.user_id = auth.uid())
    )
  );

CREATE POLICY "Anyone can delete scenarios for public decisions"
  ON scenarios FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM decisions
      WHERE decisions.id = scenarios.decision_id
      AND (decisions.is_public = true OR decisions.user_id IS NULL OR decisions.user_id = auth.uid())
    )
  );