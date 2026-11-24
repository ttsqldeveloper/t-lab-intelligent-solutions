import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/tlab-site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | T-Lab Custom Software" },
      { name: "description", content: "Explore T-Lab’s four service divisions and use the AI-powered service finder to get a tailored recommendation and inquiry draft." },
      { property: "og:title", content: "Intelligent Business Solutions | T-Lab Services" },
      { property: "og:description", content: "Software, AI, data and automation—joined up around real business needs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return <ServicesPage />;
}