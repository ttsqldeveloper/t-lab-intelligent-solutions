import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/tlab-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "T-Lab Custom Software | Intelligent Business Solutions" },
      { name: "description", content: "T-Lab builds thoughtful software, AI, data and automation solutions that make work simpler and create room for what comes next." },
      { property: "og:title", content: "T-Lab Custom Software | Intelligent Business Solutions" },
      { property: "og:description", content: "Ideas are good. Intelligent execution is better. Explore software, AI, data and automation with T-Lab." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <HomePage />;
}
