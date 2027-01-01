import { apiRequest } from "./client";
import type { Account, AuthSession } from "../types/auth";
import type { StudentProfileFormData } from "../types/studentProfile";

export function registerProfile(username: string, password: string, profile: StudentProfileFormData) {
    return apiRequest<AuthSession>("/auth/register", {
        method: "POST", body: { username, password, profile }, anonymous: true,
    });
}

export function login(username: string, password: string) {
    return apiRequest<AuthSession>("/auth/login", {
        method: "POST", body: { username, password }, anonymous: true,
    });
}

export const getAccount = () => apiRequest<Account>("/auth/me");
export const logout = () => apiRequest<void>("/auth/logout", { method: "POST" });
