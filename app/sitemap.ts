import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ezekiel-ayodeji-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/rough-space", priority: 0.5 },
    { path: "/case-studies/siiqo", priority: 0.8 },
    { path: "/case-studies/queuelite", priority: 0.8 },
    { path: "/case-studies/queuelite/product-thinking", priority: 0.5 },
    { path: "/case-studies/canvoy", priority: 0.7 },
    { path: "/case-studies/wayagram", priority: 0.7 },
    { path: "/v2/tradeflow", priority: 0.8 },
    { path: "/v2/football-fan-arena", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/book", priority: 0.6 },
    { path: "/work", priority: 0.8 },
    { path: "/case-studies/betbonanza", priority: 0.6 },
    { path: "/case-studies/dm-confirmed-order", priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
