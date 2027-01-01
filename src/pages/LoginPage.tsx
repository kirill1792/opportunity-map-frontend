import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { login } from "../api/authApi";
import { useAuth } from "../useAuth";

export function LoginPage() {
    const { signIn } = useAuth();
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        setBusy(true);
        setError("");
        try {
            signIn(await login(String(fields.get("username")), String(fields.get("password"))));
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not sign in");
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="app-shell">
            <section className="form-card login-card">
                <Link className="back-link" to="/opportunities">← Browse opportunities</Link>
                <h1>Sign in</h1>
                <form className="profile-form" onSubmit={handleLogin}>
                    <label>Username
                        <input name="username" autoComplete="username" required maxLength={32} />
                    </label>
                    <label>Password
                        <input name="password" type="password" autoComplete="current-password" required maxLength={128} />
                    </label>
                    {error && <p role="alert" className="error-message">{error}</p>}
                    <button className="button primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
                    <Link className="button secondary" to="/create-profile">Create an account</Link>
                </form>
            </section>
        </main>
    );
}
