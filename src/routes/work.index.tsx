import { createFileRoute } from "@tanstack/react-router";
import Work from "@/pages/Work";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — En Zuo" },
      {
        name: "description",
        content:
          "WordPress website projects by EN ZUO — custom business sites and WooCommerce stores built for clarity, responsive design, and conversion-focused user experiences.",
      },
      { property: "og:title", content: "Work — En Zuo" },
      {
        property: "og:description",
        content:
          "Selected WordPress websites and WooCommerce projects by EN ZUO.",
      },
    ],
  }),
  component: Work,
});
