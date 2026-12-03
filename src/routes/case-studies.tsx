import { createFileRoute } from "@tanstack/react-router";

import { CaseStudiesPage } from "@/components/tlab-site";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies | T-Lab Custom Software" },
      { name: "description", content: "Explore T-Lab’s Carpentry Shop case study: a practical web application for managing carpentry orders and tracking completion status." },
      { property: "og:title", content: "Carpentry Shop Case Study | T-Lab" },
      { property: "og:description", content: "A focused web application for managing carpentry orders and tracking completion, with no unverified performance claims." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudies,
});

function CaseStudies() {
  return <CaseStudiesPage />;
}