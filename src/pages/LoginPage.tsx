import {type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginById } from "../api/authApi";

export function LoginPage() {
    const navigate = useNavigate();

    const [userId, setUserId] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const trimmedUserId = userId.trim();

        if (!trimmedUserId) {
            setError("Enter your temporary user ID");
            return;
        }

        try {
            setIsLoading(true);
            setError("");

            const session = await loginById(Number(trimmedUserId));

            localStorage.setItem("user_id", String(session.user_id));

            navigate("/profile");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to open profile");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <main className="app-shell">
            <section className="hero-card">
                <div className="hero-badge">MVP access</div>

                <h1>Opportunity Map</h1>

                <p className="hero-subtitle">
                    A personal radar for internships, hackathons, research programs and
                    student opportunities.
                </p>

                <div className="access-panel">
                    <form onSubmit={handleLogin}>
                        <div className="form-group">
                            <label htmlFor="userId">Already have a temporary ID?</label>

                            <div className="input-row">
                                <input
                                    id="userId"
                                    type="number"
                                    min="1"
                                    placeholder="Enter user ID"
                                    value={userId}
                                    onChange={(event) => setUserId(event.target.value)}
                                />

                                <button className="button primary" type="submit">
                                    {isLoading ? "Opening..." : "Open profile"}
                                </button>
                            </div>
                        </div>

                        {error && <p className="error-message">{error}</p>}
                    </form>

                    <div className="divider">
                        <span>or</span>
                    </div>

                    <button
                        className="button secondary"
                        type="button"
                        onClick={() => navigate("/create-profile")}
                    >
                        Create new profile
                    </button>
                </div>

                <p className="note">
                    Temporary MVP login: anyone with the user ID can open this test
                    profile.
                </p>
            </section>
        </main>
    );
}