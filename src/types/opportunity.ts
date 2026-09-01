export type MatchCategory =
    | "ready_now"
    | "almost_ready"
    | "long_term"
    | "not_recommended";

export type EligibilityStatus = "eligible" | "ineligible" | "unknown";

export type SkillRequirement = "required" | "nice_to_have";

export type MatchedSkill = {
  skill: string;
  current_level: number;
  required_level: number;
  requirement: SkillRequirement;
};

export type MissingSkill = {
  skill: string;
  current_level: number;
  required_level: number;
  gap: number;
  requirement: SkillRequirement;
};

export type MatchingResult = {
  total_score: number;
  category: MatchCategory;
  eligibility_status: EligibilityStatus;
  skill_score: number | null;
  interest_score: number | null;
  level_score: number | null;
  format_score: number | null;
  deadline_score: number | null;
  goal_score: number | null;
  effort_score: number | null;
  matched_skills: MatchedSkill[];
  missing_skills: MissingSkill[];
  nice_missing_skills: MissingSkill[];
  reasons: string[];
  warnings: string[];
  next_steps: string[];
  days_left: number | null;
  is_urgent: boolean;
};

export type Opportunity = {
  id: number;
  title: string;
  description: string | null;
  source_url: string;
  image_url: string | null;
  type: string;
  field: string | null;
  level: string;
  format: string;
  location: string | null;
  deadline: string | null;
  start_date: string | null;
  end_date: string | null;
  language: string | null;
  is_paid: boolean | null;
  estimated_effort: number | null;
  eligibility: string | null;
  required_skills: Record<string, number>;
  nice_to_have_skills: Record<string, number>;
  tags: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
  match: MatchingResult | null;
};
