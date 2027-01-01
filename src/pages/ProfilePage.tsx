import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProfile, updateMyProfile } from "../api/profileApi";
import { StudentProfileForm } from "../components/StudentProfileForm";
import {
    GOAL_OPTIONS,
    INTEREST_OPTIONS,
    PREFERRED_FORMAT_OPTIONS,
    SKILL_OPTIONS,
} from "../constants/profileOptions";
import type {
    StudentProfile,
    StudentProfileFormData,
} from "../types/studentProfile";

function getLabel(
    options: readonly { value: string; label: string }[],
    value: string,
): string {
    return options.find((option) => option.value === value)?.label ?? value;
}

function profileToFormData(profile: StudentProfile): StudentProfileFormData {
    return {
        name: profile.name,
        university: profile.university ?? "",
        year_of_study: profile.year_of_study,
        degree_direction: profile.degree_direction,
        interests: profile.interests,
        skills: profile.skills,
        preferred_formats: profile.preferred_formats,
        available_hours_per_week: profile.available_hours_per_week,
        goals: profile.goals,
        experience_level: profile.experience_level,
        portfolio_links: profile.portfolio_links,
    };
}

export function ProfilePage() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState<StudentProfile | null>(null);
    const [formData, setFormData] = useState<StudentProfileFormData | null>(null);
    const [error, setError] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const userId = localStorage.getItem("user_id");

        if (!userId) {
            navigate("/login", { replace: true });
            return;
        }

        async function loadProfile(currentUserId: string) {
            try {
                setError("");
                const loadedProfile = await getMyProfile(currentUserId);
                setProfile(loadedProfile);
                setFormData(profileToFormData(loadedProfile));
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load profile");
            }
        }

        void loadProfile(userId);
    }, [navigate]);

    function handleLogout() {
        localStorage.removeItem("user_id");
        navigate("/login", { replace: true });
    }

    async function handleSaveProfile() {
        const userId = localStorage.getItem("user_id");

        if (!userId || !formData) {
            navigate("/login", { replace: true });
            return;
        }

        try {
            setIsLoading(true);
            setError("");

            const updatedProfile = await updateMyProfile(userId, formData);

            setProfile(updatedProfile);
            setFormData(profileToFormData(updatedProfile));
            setIsEditing(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update profile");
        } finally {
            setIsLoading(false);
        }
    }

    if (error && !profile) {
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

    if (!profile || !formData) {
        return (
            <main className="page-shell">
                <section className="form-card">
                    <p className="page-subtitle">Loading profile...</p>
                </section>
            </main>
        );
    }

    if (isEditing) {
        return (
            <main className="page-shell">
                <section className="form-card wide-card">
                    <div className="profile-header">
                        <div>
                            <div className="hero-badge">Temporary ID: {profile.user_id}</div>
                            <h1>Edit profile</h1>
                            <p className="page-subtitle">
                                Update your interests, skills, goals and availability.
                            </p>
                        </div>

                        <button
                            className="button secondary small"
                            type="button"
                            onClick={() => {
                                setFormData(profileToFormData(profile));
                                setIsEditing(false);
                            }}
                        >
                            Cancel
                        </button>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <StudentProfileForm
                        formData={formData}
                        submitLabel="Save changes"
                        isLoading={isLoading}
                        onChange={setFormData}
                        onSubmit={handleSaveProfile}
                    />
                </section>
            </main>
        );
    }

    return (
        <main className="page-shell">
            <section className="form-card wide-card">
                <div className="profile-header">
                    <div>
                        <div className="hero-badge">Temporary ID: {profile.user_id}</div>
                        <h1>{profile.name}</h1>
                        <p className="page-subtitle">{profile.degree_direction}</p>
                    </div>

                    <div className="profile-actions">
                        <button
                            className="button primary small"
                            type="button"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit profile
                        </button>

                        <button
                            className="button secondary small"
                            type="button"
                            onClick={handleLogout}
                        >
                            Change ID
                        </button>
                    </div>
                </div>

                <div className="profile-grid">
                    <div className="profile-item">
                        <span>University</span>
                        <strong>{profile.university || "Not specified"}</strong>
                    </div>

                    <div className="profile-item">
                        <span>Year of study</span>
                        <strong>{profile.year_of_study}</strong>
                    </div>

                    <div className="profile-item">
                        <span>Experience</span>
                        <strong>{profile.experience_level}</strong>
                    </div>

                    <div className="profile-item">
                        <span>Available hours/week</span>
                        <strong>{profile.available_hours_per_week}</strong>
                    </div>
                </div>

                <section className="profile-section">
                    <h2>Interests</h2>
                    <div className="readonly-chip-grid">
                        {profile.interests.length > 0 ? (
                            profile.interests.map((interest) => (
                                <span className="readonly-chip" key={interest}>
                  {getLabel(INTEREST_OPTIONS, interest)}
                </span>
                            ))
                        ) : (
                            <p className="empty-text">No interests selected yet.</p>
                        )}
                    </div>
                </section>

                <section className="profile-section">
                    <h2>Skills</h2>
                    <div className="readonly-list">
                        {profile.skills.length > 0 ? (
                            profile.skills.map((item) => (
                                <div className="readonly-row" key={item.skill}>
                                    <span>{getLabel(SKILL_OPTIONS, item.skill)}</span>
                                    <strong>{item.level}</strong>
                                </div>
                            ))
                        ) : (
                            <p className="empty-text">No skills selected yet.</p>
                        )}
                    </div>
                </section>

                <section className="profile-section">
                    <h2>Preferred formats</h2>
                    <div className="readonly-chip-grid">
                        {profile.preferred_formats.length > 0 ? (
                            profile.preferred_formats.map((format) => (
                                <span className="readonly-chip" key={format}>
                  {getLabel(PREFERRED_FORMAT_OPTIONS, format)}
                </span>
                            ))
                        ) : (
                            <p className="empty-text">No preferred formats selected yet.</p>
                        )}
                    </div>
                </section>

                <section className="profile-section">
                    <h2>Goals</h2>
                    <div className="readonly-chip-grid">
                        {profile.goals.length > 0 ? (
                            profile.goals.map((goal) => (
                                <span className="readonly-chip" key={goal}>
                  {getLabel(GOAL_OPTIONS, goal)}
                </span>
                            ))
                        ) : (
                            <p className="empty-text">No goals selected yet.</p>
                        )}
                    </div>
                </section>

                <section className="profile-section">
                    <h2>Portfolio links</h2>
                    {profile.portfolio_links.length > 0 ? (
                        <div className="readonly-list">
                            {profile.portfolio_links.map((link) => (
                                <a
                                    className="portfolio-link"
                                    key={link}
                                    href={link}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {link}
                                </a>
                            ))}
                        </div>
                    ) : (
                        <p className="empty-text">No portfolio links yet.</p>
                    )}
                </section>

                <p className="note">
                    Save your temporary ID: <strong>{profile.user_id}</strong>. You can use
                    it later to open this test profile.
                </p>
            </section>
        </main>
    );
}