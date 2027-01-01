import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../useAuth";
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
    const { signIn } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");

    const [formData, setFormData] =
        useState<StudentProfileFormData>(initialFormData);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit() {
        try {
            setIsLoading(true);
            setError("");

            if (password !== confirmation) throw new Error("Passwords do not match");
            signIn(await registerProfile(username, password, formData));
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

                <h1>Create your account</h1>

                <p className="page-subtitle">
                    Tell Opportunity Map what you study, what you know, and what kind of
                    opportunities you want.
                </p>

                {error && <p className="error-message">{error}</p>}

                <StudentProfileForm
                    formData={formData}
                    submitLabel="Create account"
                    isLoading={isLoading}
                    onChange={setFormData}
                    onSubmit={handleSubmit}
                >
                    <label>Username
                        <input required autoComplete="username" pattern="[a-zA-Z0-9_.\-]{3,32}"
                            title="3–32 letters, numbers, dots, underscores or hyphens"
                            value={username} onChange={e => setUsername(e.target.value)} />
                        <small>3–32 characters. Use English letters, numbers, dots, underscores or hyphens.</small>
                    </label>
                    <label>Password
                        <input type="password" required minLength={8} maxLength={128}
                            autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} />
                        <small>8–128 characters</small>
                    </label>
                    <label>Confirm password
                        <input type="password" required autoComplete="new-password"
                            value={confirmation} onChange={e => setConfirmation(e.target.value)} />
                    </label>
                </StudentProfileForm>
            </section>
        </main>
    );
}