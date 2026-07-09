import { apiRequest } from "./client";
import type {
    StudentProfile,
    StudentProfileFormData,
} from "../types/studentProfile";

export function getMyProfile(userId: string): Promise<StudentProfile> {
    return apiRequest<StudentProfile>("/profile/me", {
        devUserId: userId,
    });
}

export function updateMyProfile(
    userId: string,
    profileData: StudentProfileFormData,
): Promise<StudentProfile> {
    return apiRequest<StudentProfile>("/profile/me", {
        method: "PUT",
        devUserId: userId,
        body: profileData,
    });
}