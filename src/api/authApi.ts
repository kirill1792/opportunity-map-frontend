import { apiRequest } from "./client";
import type { AuthSession } from "../types/auth";
import type { StudentProfileFormData } from "../types/studentProfile";

export function registerProfile(
    profileData: StudentProfileFormData,
): Promise<AuthSession> {
    return apiRequest<AuthSession>("/dev/auth/register-profile", {
        method: "POST",
        body: profileData,
    });
}

export function loginById(userId: number): Promise<AuthSession> {
    return apiRequest<AuthSession>("/dev/auth/login-by-id", {
        method: "POST",
        body: {
            user_id: userId,
        },
    });
}