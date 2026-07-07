import { MetadataRoute } from "next";
import { prisma } from "./lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const links = await prisma.inviteLink.findMany({
    where: { isPublished: true },
    select: { id: true, updatedAt: true },
  });

  return [
    {
      url: "https://invitelinks.com",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    ...links.map((link) => ({
      url: `https://invitelinks.com/link/${link.id}`,
      lastModified: link.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
