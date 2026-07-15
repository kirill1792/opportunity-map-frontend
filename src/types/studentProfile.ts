export type ExperienceLevel = "novice" | "beginner" | "intermediate" | "advanced" | "expert";

export type SkillLevel = "novice" | "beginner" | "intermediate" | "advanced" | "expert";

export type StudentSkill = {
    skill: string;
    level: SkillLevel;
};

export type StudentProfile = {
    id: number;
    user_id: number;
    name: string;
    university: string | null;
    year_of_study: number;
    degree_direction: string;
    interests: string[];
    skills: StudentSkill[];
    preferred_formats: string[];
    available_hours_per_week: number;
    goals: string[];
    experience_level: ExperienceLevel;
    portfolio_links: string[];
    created_at: string;
    updated_at: string;
};

export type StudentProfileFormData = {
    name: string;
    university: string;
    year_of_study: number;
    degree_direction: string;
    interests: string[];
    skills: StudentSkill[];
    preferred_formats: string[];
    available_hours_per_week: number;
    goals: string[];
    experience_level: ExperienceLevel;
    portfolio_links: string[];
};