import { createServerFn, getRequestHeader } from "@tanstack/react-start";

import { recommendationInputSchema } from "./service-divisions";
import { createServiceRecommendation } from "./service-recommendation.server";

export const recommendServiceDivision = createServerFn({ method: "POST" })
  .inputValidator((input) => recommendationInputSchema.parse(input))
  .handler(async ({ data }) => {
    const lovableApiKey = process.env["LOVABLE_API_KEY"];
    if (!lovableApiKey) {
      return { ok: false as const, error: "The recommendation service is not configured yet." };
    }

    try {
      const recommendation = await createServiceRecommendation(
        data.challenge,
        lovableApiKey,
        getRequestHeader("X-Lovable-AIG-Run-ID"),
      );
      return { ok: true as const, recommendation };
    } catch (error) {
      return { ok: false as const, error: getSafeRecommendationError(error) };
    }
  });

function getSafeRecommendationError(error: unknown): string {
  const statusCode =
    typeof error === "object" && error !== null && "statusCode" in error && typeof error.statusCode === "number"
      ? error.statusCode
      : typeof error === "object" && error !== null && "status" in error && typeof error.status === "number"
        ? error.status
        : undefined;
  const message = error instanceof Error ? error.message : "";

  if (statusCode === 401) return "The recommendation service is unavailable. Please contact T-Lab.";
  if (statusCode === 402) return message || "AI credits are currently unavailable. Please try again later.";
  if (statusCode === 403) return message || "AI access is currently unavailable. Please contact T-Lab.";
  if (statusCode === 404) return "The recommendation service is unavailable right now.";
  if (statusCode === 429) return message || "Too many requests right now. Please wait a moment before trying again.";
  if (statusCode !== undefined && statusCode >= 500) {
    return message || "The recommendation service is temporarily unavailable. Please try again later.";
  }
  if (statusCode === 400) return message || "This description could not be processed. Please edit it and try again.";
  return "We couldn’t create a recommendation just now. Please try again.";
}