import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerProfile } from "../api/authApi";
import { StudentProfileForm } from "../components/StudentProfileForm";
import type { StudentProfileFormData } from "../types/studentProfile";

const initialFormData: StudentProfileFormData = {
    name: "",
    university: "",
    year_of_study: 1,
    degree_direction: "",
    interests: [],
    skills: [],
    preferred_formats: [],
    available_hours_per_week: 8,
    goals: [],
    experience_level: "beginner",
    portfolio_links: [],
};

export function CreateProfilePage() {
    const navigate = useNavigate();

    const [formData, setFormData] =
        useState<StudentProfileFormData>(initialFormData);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit() {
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
            <section className="form-card wide-card">
                <button className="back-link" type="button" onClick={() => navigate("/login")}>
                    ← Back
                </button>

                <h1>Create your profile</h1>

                <p className="page-subtitle">
                    Tell Opportunity Map what you study, what you know, and what kind of
                    opportunities you want.
                </p>

                {error && <p className="error-message">{error}</p>}

                <StudentProfileForm
                    formData={formData}
                    submitLabel="Create profile"
                    isLoading={isLoading}
                    onChange={setFormData}
                    onSubmit={handleSubmit}
                />
            </section>
        </main>
    );
}