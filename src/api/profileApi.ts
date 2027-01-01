import { apiRequest } from "./client";
import type { StudentProfile, StudentProfileFormData } from "../types/studentProfile";

export function getMyProfile() {
    return apiRequest<StudentProfile>("/profile/me");
}

export function updateMyProfile(body: StudentProfileFormData) {
    return apiRequest<StudentProfile>("/profile/me", { method: "PUT", body });
}
