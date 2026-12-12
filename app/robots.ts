import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const disallow = [
    "/api/",
    "/admin/",
    "/faculty/",
    "/student/",
    "/dashboard/",
    "/login",
    "/preview/",
    "/assets/images/b2.webp",
    "/assets/images/bm.webp",
  ];
  const userAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "Google-Extended", "Googlebot", "Bingbot"];

  return {
    rules: [
      ...userAgents.map((userAgent) => ({ userAgent, allow: "/", disallow })),
      { userAgent: "*", allow: "/", disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
