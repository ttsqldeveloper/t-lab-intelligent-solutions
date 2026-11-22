import { z } from "zod";

export const serviceDivisions = [
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    description: "Digital products designed around the way your business really works.",
    detail: "Websites · Enterprise applications · Mobile apps · APIs",
    focus: "Websites, enterprise applications, mobile apps, and APIs.",
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    description: "Turn patterns in your data into sharper decisions and smarter workflows.",
    detail: "Predictive modelling · Classification · Intelligent automation",
    focus: "Predictive modelling, classification, and intelligent automation.",
  },
  {
    id: "data-engineering-analytics",
    title: "Data Engineering & Analytics",
    description: "Build a reliable path from disconnected data to clear answers.",
    detail: "Database architecture · ETL pipelines · Dashboards · BI",
    focus: "Database architecture, ETL pipelines, dashboards, and business intelligence.",
  },
  {
    id: "enterprise-automation",
    title: "Enterprise Automation",
    description: "Give repetitive processes less room to slow good people down.",
    detail: "Workflow automation · Document processing · System integration",
    focus: "Workflow automation, document processing, and system integration.",
  },
] as const;

export type ServiceDivisionId = (typeof serviceDivisions)[number]["id"];

export const recommendationInputSchema = z
  .object({
    challenge: z.string().trim().min(20).max(2500),
  })
  .strict();

export const recommendationOutputSchema = z
  .object({
    divisionId: z.string(),
    explanation: z.string(),
    inquirySubject: z.string(),
    inquiryBody: z.string(),
  })
  .strict();

export type ServiceRecommendation = {
  divisionId: ServiceDivisionId;
  explanation: string;
  inquirySubject: string;
  inquiryBody: string;
};

export function normalizeRecommendation(value: unknown): ServiceRecommendation | null {
  const parsed = recommendationOutputSchema.safeParse(value);
  if (!parsed.success) return null;

  const division = serviceDivisions.find(({ id }) => id === parsed.data.divisionId);
  if (!division) return null;

  const explanation = parsed.data.explanation.trim().slice(0, 700).trimEnd();
  const inquirySubject = parsed.data.inquirySubject.trim().slice(0, 120).trimEnd();
  const inquiryBody = parsed.data.inquiryBody.trim().slice(0, 2400).trimEnd();
  if (!explanation || !inquirySubject || !inquiryBody) return null;

  return {
    divisionId: division.id,
    explanation,
    inquirySubject,
    inquiryBody,
  };
}

export const publicContactEmail = "tebohosrmoloi@gmail.com";

export function buildInquiryMailto(subject: string, body: string) {
  return `mailto:${publicContactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}