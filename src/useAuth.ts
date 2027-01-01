import { createContext, useContext } from "react";
import type { Account, AuthSession } from "./types/auth";

type AuthState = {
    user: Account | null;
    signIn: (session: AuthSession) => void;
    signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthState | null>(null);

export function useAuth() {
    const auth = useContext(AuthContext);
    if (!auth) throw new Error("Missing AuthProvider");
    return auth;
}
