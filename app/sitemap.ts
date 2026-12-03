import type { MetadataRoute } from "next";
import { loadState } from "@/lib/store";
const SITE=(process.env.NEXT_PUBLIC_SITE_URL||"https://timeline.yogalab.my.id").replace(/\/$/,"");
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const out: MetadataRoute.Sitemap = [{ url: SITE+"/", lastModified: new Date(), changeFrequency: "daily", priority: 1 }];
  try {
    const s = await loadState();
    for (const e of s.events.filter((x) => x.status === "published")) {
      out.push({ url: `${SITE}/event/${e.slug}`, lastModified: new Date(e.updatedAt || e.date), changeFrequency: "monthly", priority: 0.7 });
    }
  } catch { /* sitemap beranda tetap terbit bila DB belum siap */ }
  return out;
}
