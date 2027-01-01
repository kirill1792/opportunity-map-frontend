import { useEffect, useState, type ReactNode } from "react";
import { getAccount, logout } from "./api/authApi";
import type { Account, AuthSession } from "./types/auth";

import { AuthContext } from "./useAuth";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<Account | null>(null);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        let active = true;
        function expire() {
            setUser(null);
            setNotice("Session expired. Please sign in again.");
        }
        window.addEventListener("auth-expired", expire);
        localStorage.removeItem("user_id");
        if (sessionStorage.getItem("access_token")) {
            getAccount()
                .then(account => { if (active) setUser(account); })
                .catch(() => {
                    if (active && sessionStorage.getItem("access_token")) setFailed(true);
                })
                .finally(() => { if (active) setLoading(false); });
        } else {
            setLoading(false);
        }
        return () => {
            active = false;
            window.removeEventListener("auth-expired", expire);
        };
    }, []);

    function signIn(session: AuthSession) {
        sessionStorage.setItem("access_token", session.access_token);
        setNotice("");
        setUser(session.user);
    }

    async function signOut() {
        try {
            await logout();
            setNotice("");
        } catch {
            setNotice("Signed out locally. Server logout could not be confirmed.");
        } finally {
            sessionStorage.removeItem("access_token");
            setUser(null);
        }
    }

    if (loading) return <p role="status">Checking your session…</p>;
    if (failed) return (
        <main className="app-shell">
            <section className="form-card">
                <p role="alert">Could not verify your session. Check the API connection.</p>
                <button className="button primary" onClick={() => location.reload()}>Retry</button>
                <button className="button secondary" onClick={() => {
                    sessionStorage.removeItem("access_token");
                    setFailed(false);
                }}>Continue as guest</button>
            </section>
        </main>
    );

    return (
        <AuthContext.Provider value={{ user, signIn, signOut }}>
            {notice && <div role="status" className="session-notice">{notice}</div>}
            <div key={user?.id ?? "guest"}>{children}</div>
        </AuthContext.Provider>
    );
}
