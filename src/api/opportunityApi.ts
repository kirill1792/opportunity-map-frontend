import { apiRequest } from "./client";
import type { Opportunity } from "../types/opportunity";

export function getOpportunities(): Promise<Opportunity[]> {
  return apiRequest<Opportunity[]>("/opportunities");
}

export function getOpportunity(
    opportunityId: number,
    devUserId: string | null = null,
): Promise<Opportunity> {
  return apiRequest<Opportunity>(`/opportunities/${opportunityId}`, {
    devUserId,
  });
}
