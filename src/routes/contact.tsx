import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/tlab-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | T-Lab Custom Software" },
      { name: "description", content: "Start a conversation with T-Lab Custom Software about your next software, data, AI or automation project." },
      { property: "og:title", content: "Let’s Talk | T-Lab Custom Software" },
      { property: "og:description", content: "Share what you are building or what could work better. Good work begins with a conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return <ContactPage />;
}