import type { MetadataRoute } from "next";
import { readCoffeeContent } from "@/lib/coffee-store";
import { readContent } from "@/lib/editable-store";
import { resolvePublicSiteOrigin } from "@/lib/site-url";

const siteUrl = resolvePublicSiteOrigin();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let travelContent: { trips: Array<{ visibility: string; updatedAt: string; slug: string }> } = { trips: [] };
  let coffeeContent: { shops: Array<{ updatedAt: string; slug: string; visibility?: string }> } = { shops: [] };
  try {
    const [{ content: travel }, { content: coffee }] = await Promise.all([readContent(), readCoffeeContent()]);
    travelContent = travel;
    coffeeContent = coffee;
  } catch {
    try {
      coffeeContent = (await readCoffeeContent()).content;
    } catch {
      coffeeContent = { shops: [] };
    }
  }
  const publicTrips = travelContent.trips.filter((trip) => trip.visibility !== "private");

  return [
    {
      changeFrequency: "weekly",
      lastModified: new Date(),
      priority: 1,
      url: siteUrl,
    },
    {
      changeFrequency: "weekly",
      lastModified: new Date(),
      priority: 0.9,
      url: `${siteUrl}/trips`,
    },
    {
      changeFrequency: "weekly",
      lastModified: new Date(),
      priority: 0.9,
      url: `${siteUrl}/coffee`,
    },
    {
      changeFrequency: "monthly",
      lastModified: new Date(),
      priority: 0.8,
      url: `${siteUrl}/drive`,
    },
    ...publicTrips.map((trip) => ({
      changeFrequency: "monthly" as const,
      lastModified: new Date(trip.updatedAt),
      priority: 0.8,
      url: `${siteUrl}/trips/${trip.slug}`,
    })),
    ...coffeeContent.shops.filter(shop => shop.visibility !== "private").map((shop) => ({
      changeFrequency: "monthly" as const,
      lastModified: new Date(shop.updatedAt),
      priority: 0.7,
      url: `${siteUrl}/coffee/${shop.slug}`,
    })),
  ];
}

