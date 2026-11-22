import { describe, expect, it } from "vitest";

import {
  buildInquiryMailto,
  normalizeRecommendation,
  recommendationInputSchema,
  serviceDivisions,
} from "@/lib/service-divisions";

describe("T-Lab service recommendations", () => {
  it("uses the four service divisions from the T-Lab brief", () => {
    expect(serviceDivisions.map(({ title }) => title)).toEqual([
      "Custom Software Development",
      "AI & Machine Learning",
      "Data Engineering & Analytics",
      "Enterprise Automation",
    ]);
  });

  it("accepts a complete challenge description and rejects one that is too short", () => {
    expect(recommendationInputSchema.safeParse({ challenge: "Our reporting process is fragmented." }).success).toBe(true);
    expect(recommendationInputSchema.safeParse({ challenge: "Need help." }).success).toBe(false);
  });

  it("only accepts a recommendation that names one of the four divisions", () => {
    expect(
      normalizeRecommendation({
        divisionId: "data-engineering-analytics",
        explanation: "The challenge starts with disconnected reporting data.",
        inquirySubject: "Improving our reporting workflow",
        inquiryBody: "Hello T-Lab, I would like to discuss our reporting workflow.",
      })?.divisionId,
    ).toBe("data-engineering-analytics");
    expect(
      normalizeRecommendation({
        divisionId: "unknown-service",
        explanation: "Reason",
        inquirySubject: "Subject",
        inquiryBody: "Body",
      }),
    ).toBeNull();
  });

  it("addresses the editable inquiry draft to T-Lab's public contact email", () => {
    const link = buildInquiryMailto("Discussing data", "Hello T-Lab, I need help with analytics.");

    expect(link.startsWith("mailto:tebohosrmoloi@gmail.com?subject=")).toBe(true);
    expect(decodeURIComponent(link)).toContain("Hello T-Lab, I need help with analytics.");
  });
});