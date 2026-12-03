import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/tlab-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "T-Lab Custom Software | Intelligent Business Solutions" },
      { name: "description", content: "T-Lab brings custom software, AI, data and automation together to streamline work, clarify information and support better-informed decisions." },
      { property: "og:title", content: "T-Lab Custom Software | Intelligent Business Solutions" },
      { property: "og:description", content: "Explore practical T-Lab solutions for simpler workflows, clearer information and better-informed business decisions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <HomePage />;
}
