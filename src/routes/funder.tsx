import { createFileRoute } from "@tanstack/react-router";

import { FunderPage } from "@/components/tlab-site";

export const Route = createFileRoute("/funder")({
  head: () => ({
    meta: [
      { title: "For Funders | T-Lab Custom Software" },
      { name: "description", content: "A board-facing overview of T-Lab’s mission, software, AI, data and automation services, and the organizational value they are designed to support." },
      { property: "og:title", content: "T-Lab for Funders | Intelligent Business Solutions" },
      { property: "og:description", content: "Explore T-Lab’s mission, service portfolio and practical approach to business technology." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Funder,
});

function Funder() {
  return <FunderPage />;
}