import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProfile } from "../api/profileApi";
import type { StudentProfile } from "../types/studentProfile";

export function ProfilePage() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState<StudentProfile | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const userId = localStorage.getItem("user_id");

        if (!userId) {
            navigate("/");
            return;
        }

        async function loadProfile(currentUserId: string) {
            try {
                setError("");
                const loadedProfile = await getMyProfile(currentUserId);
                setProfile(loadedProfile);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load profile");
            }
        }

        void loadProfile(userId);
    }, [navigate]);

    function handleLogout() {
        localStorage.removeItem("user_id");
        navigate("/");
    }

    if (error) {
        return (
            <main className="page-shell">
                <section className="form-card">
                    <h1>Something went wrong</h1>
                    <p className="error-message">{error}</p>
                    <button className="button secondary" onClick={handleLogout}>
                        Back to login
                    </button>
                </section>
            </main>
        );
    }

    if (!profile) {
        return (
            <main className="page-shell">
                <section className="form-card">
                    <p className="page-subtitle">Loading profile...</p>
                </section>
            </main>
        );
    }

    return (
        <main className="page-shell">
            <section className="form-card">
                <div className="profile-header">
                    <div>
                        <div className="hero-badge">Temporary ID: {profile.user_id}</div>
                        <h1>{profile.name}</h1>
                        <p className="page-subtitle">{profile.degree_direction}</p>
                    </div>

                    <button className="button secondary small" onClick={handleLogout}>
                        Change ID
                    </button>
                </div>

                <div className="profile-grid">
                    <div className="profile-item">
                        <span>Year of study</span>
                        <strong>{profile.year_of_study}</strong>
                    </div>

                    <div className="profile-item">
                        <span>Experience</span>
                        <strong>{profile.experience_level}</strong>
                    </div>

                    <div className="profile-item">
                        <span>University</span>
                        <strong>{profile.university || "Not specified"}</strong>
                    </div>

                    <div className="profile-item">
                        <span>Available hours/week</span>
                        <strong>{profile.available_hours_per_week}</strong>
                    </div>
                </div>

                <p className="note">
                    Save your temporary ID: <strong>{profile.user_id}</strong>. You can use
                    it later to open this test profile.
                </p>
            </section>
        </main>
    );
}