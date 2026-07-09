import {type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerProfile } from "../api/authApi";
import type {
    ExperienceLevel,
    StudentProfileFormData,
} from "../types/studentProfile";

const initialFormData: StudentProfileFormData = {
    name: "",
    year_of_study: 1,
    degree_direction: "",
    university: "",
    experience_level: "beginner",
    available_hours_per_week: 8,
};

export function CreateProfilePage() {
    const navigate = useNavigate();

    const [formData, setFormData] =
        useState<StudentProfileFormData>(initialFormData);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    function updateField<K extends keyof StudentProfileFormData>(
        field: K,
        value: StudentProfileFormData[K],
    ) {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            setIsLoading(true);
            setError("");

            const session = await registerProfile(formData);

            localStorage.setItem("user_id", String(session.user_id));

            navigate("/profile");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to create profile");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="page-shell">
            <section className="form-card">
                <button className="back-link" type="button" onClick={() => navigate("/")}>
                    ← Back
                </button>

                <h1>Create your profile</h1>

                <p className="page-subtitle">
                    Tell Opportunity Map what stage you are at. This will later power your
                    recommendations.
                </p>

                <form className="profile-form" onSubmit={handleSubmit}>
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
                        University
                        <input
                            value={formData.university}
                            onChange={(event) => updateField("university", event.target.value)}
                            placeholder="HSE University"
                        />
                    </label>

                    <label>
                        Experience level
                        <select
                            value={formData.experience_level}
                            onChange={(event) =>
                                updateField(
                                    "experience_level",
                                    event.target.value as ExperienceLevel,
                                )
                            }
                        >
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                        </select>
                    </label>

                    <label>
                        Available hours per week
                        <input
                            type="number"
                            min="0"
                            max="80"
                            value={formData.available_hours_per_week}
                            onChange={(event) =>
                                updateField(
                                    "available_hours_per_week",
                                    Number(event.target.value),
                                )
                            }
                            required
                        />
                    </label>

                    {error && <p className="error-message">{error}</p>}

                    <button className="button primary full-width" type="submit">
                        {isLoading ? "Creating..." : "Create profile"}
                    </button>
                </form>
            </section>
        </main>
    );
}