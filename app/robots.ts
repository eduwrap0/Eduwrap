import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const disallow = [
    "/api/",
    "/admin/",
    "/editor/",
    "/faculty/",
    "/student/",
    "/dashboard/",
    "/login",
    "/preview/",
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
