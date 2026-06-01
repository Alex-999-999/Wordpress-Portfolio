import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "En Zuo" },
      {
        name: "description",
        content:
          "En Zuo — WordPress developer portfolio showcasing custom business websites, WooCommerce stores, and conversion-focused online experiences.",
      },
      { property: "og:title", content: "En Zuo" },
      {
        property: "og:description",
        content: "WordPress developer portfolio by En Zuo.",
      },
    ],
  }),
  component: Index,
});
