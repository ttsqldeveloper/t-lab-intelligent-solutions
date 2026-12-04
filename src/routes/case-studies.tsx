import { createFileRoute } from "@tanstack/react-router";

import { CaseStudiesPage } from "@/components/tlab-site";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies | T-Lab Custom Software" },
      { name: "description", content: "Explore T-Lab portfolio stories: Carpentry Shop order tracking and Farm Wise Helper, a farming guidance companion shaped around farm type and region." },
      { property: "og:title", content: "T-Lab Case Studies | Practical Software Projects" },
      { property: "og:description", content: "See how T-Lab projects address practical workflows in carpentry order tracking and small-scale farming guidance." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudies,
});

function CaseStudies() {
  return <CaseStudiesPage />;
}