export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type StudentProfile = {
    id: number;
    user_id: number;
    name: string;
    year_of_study: number;
    degree_direction: string;
    university: string | null;
    experience_level: ExperienceLevel;
    available_hours_per_week: number;
    created_at: string;
    updated_at: string;
};

export type StudentProfileFormData = {
    name: string;
    year_of_study: number;
    degree_direction: string;
    university: string;
    experience_level: ExperienceLevel;
    available_hours_per_week: number;
};