import type { FormEvent, ReactNode } from "react";
import {
    GOAL_OPTIONS,
    INTEREST_OPTIONS,
    PREFERRED_FORMAT_OPTIONS,
    SKILL_OPTIONS,
} from "../constants/profileOptions";
import type {
    ExperienceLevel,
    SkillLevel,
    StudentProfileFormData,
} from "../types/studentProfile";

type StudentProfileFormProps = {
    formData: StudentProfileFormData;
    children?: ReactNode;
    submitLabel: string;
    isLoading: boolean;
    onChange: (formData: StudentProfileFormData) => void;
    onSubmit: () => void;
};

function toggleStringValue(values: string[], value: string): string[] {
    if (values.includes(value)) {
        return values.filter((item) => item !== value);
    }

    return [...values, value];
}

export function StudentProfileForm({
                                       children,
                                       formData,
                                       submitLabel,
                                       isLoading,
                                       onChange,
                                       onSubmit,
                                   }: StudentProfileFormProps) {
    function updateField<K extends keyof StudentProfileFormData>(
        field: K,
        value: StudentProfileFormData[K],
    ) {
        onChange({
            ...formData,
            [field]: value,
        });
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        onSubmit();
    }

    function toggleInterest(value: string) {
        updateField("interests", toggleStringValue(formData.interests, value));
    }

    function toggleGoal(value: string) {
        updateField("goals", toggleStringValue(formData.goals, value));
    }

    function togglePreferredFormat(value: string) {
        updateField(
            "preferred_formats",
            toggleStringValue(formData.preferred_formats, value),
        );
    }

    function toggleSkill(skill: string) {
        const skillExists = formData.skills.some((item) => item.skill === skill);

        if (skillExists) {
            updateField(
                "skills",
                formData.skills.filter((item) => item.skill !== skill),
            );
            return;
        }

        updateField("skills", [
            ...formData.skills,
            {
                skill,
                level: "beginner",
            },
        ]);
    }

    function updateSkillLevel(skill: string, level: SkillLevel) {
        updateField(
            "skills",
            formData.skills.map((item) =>
                item.skill === skill ? { ...item, level } : item,
            ),
        );
    }

    function updatePortfolioLinks(value: string) {
        const links = value
            .split("\n")
            .map((link) => link.trim())
            .filter(Boolean);

        updateField("portfolio_links", links);
    }

    return (
        <form className="profile-form" onSubmit={handleSubmit}>
            {children}
            <label>
                Name
                <input
                    value={formData.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    placeholder="Kirill"
                    required
                />
            </label>

            <label>
                University
                <input
                    value={formData.university}
                    onChange={(event) => updateField("university", event.target.value)}
                    placeholder="HSE University"
                />
            </label>

            <div className="form-grid">
                <label>
                    Year of study
                    <input
                        type="number"
                        min="1"
                        max="6"
                        value={formData.year_of_study}
                        onChange={(event) =>
                            updateField("year_of_study", Number(event.target.value))
                        }
                        required
                    />
                </label>

                <label>
                    Available hours per week
                    <input
                        type="number"
                        min="0"
                        max="80"
                        value={formData.available_hours_per_week}
                        onChange={(event) =>
                            updateField("available_hours_per_week", Number(event.target.value))
                        }
                        required
                    />
                </label>
            </div>

            <label>
                Degree direction
                <input
                    value={formData.degree_direction}
                    onChange={(event) =>
                        updateField("degree_direction", event.target.value)
                    }
                    placeholder="Applied Mathematics"
                    required
                />
            </label>

            <label>
                Experience level
                <select
                    value={formData.experience_level}
                    onChange={(event) =>
                        updateField("experience_level", event.target.value as ExperienceLevel)
                    }
                >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
            </label>

            <section className="form-section">
                <h2>Interests</h2>
                <p>Choose areas you want to explore.</p>

                <div className="chip-grid">
                    {INTEREST_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            className={
                                formData.interests.includes(option.value)
                                    ? "chip selected"
                                    : "chip"
                            }
                            type="button"
                            onClick={() => toggleInterest(option.value)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </section>

            <section className="form-section">
                <h2>Skills</h2>
                <p>Select what you already know and set your level.</p>

                <div className="chip-grid">
                    {SKILL_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            className={
                                formData.skills.some((item) => item.skill === option.value)
                                    ? "chip selected"
                                    : "chip"
                            }
                            type="button"
                            onClick={() => toggleSkill(option.value)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>

                {formData.skills.length > 0 && (
                    <div className="selected-skills">
                        {formData.skills.map((item) => {
                            const skillLabel =
                                SKILL_OPTIONS.find((option) => option.value === item.skill)
                                    ?.label ?? item.skill;

                            return (
                                <div className="skill-row" key={item.skill}>
                                    <span>{skillLabel}</span>

                                    <select
                                        value={item.level}
                                        onChange={(event) =>
                                            updateSkillLevel(item.skill, event.target.value as SkillLevel)
                                        }
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                    </select>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            <section className="form-section">
                <h2>Preferred formats</h2>
                <p>Choose what kind of opportunities you want to see.</p>

                <div className="chip-grid">
                    {PREFERRED_FORMAT_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            className={
                                formData.preferred_formats.includes(option.value)
                                    ? "chip selected"
                                    : "chip"
                            }
                            type="button"
                            onClick={() => togglePreferredFormat(option.value)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </section>

            <section className="form-section">
                <h2>Goals</h2>
                <p>What do you want Opportunity Map to help you with?</p>

                <div className="chip-grid">
                    {GOAL_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            className={
                                formData.goals.includes(option.value) ? "chip selected" : "chip"
                            }
                            type="button"
                            onClick={() => toggleGoal(option.value)}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </section>

            <label>
                Portfolio links
                <textarea
                    value={formData.portfolio_links.join("\n")}
                    onChange={(event) => updatePortfolioLinks(event.target.value)}
                    placeholder={"https://github.com/...\nhttps://kaggle.com/..."}
                    rows={4}
                />
            </label>

            <button className="button primary full-width" type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : submitLabel}
            </button>
        </form>
    );
}