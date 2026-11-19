import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/tlab-site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Founder | T-Lab Custom Software" },
      { name: "description", content: "Meet Teboho Moloi, founder of T-Lab Custom Software: a Microsoft-certified SQL and BI developer building practical software and data solutions." },
      { property: "og:title", content: "Meet Teboho Moloi | T-Lab Custom Software" },
      { property: "og:description", content: "A software developer with a data-first mind and a bias for solving useful problems." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return <AboutPage />;
}