import { prisma } from "./lib/prisma";
import HomePageClient from "./components/HomePageClient";

interface InviteLink {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  cover: string | null;
  clickCount: number;
  isPublished: boolean;
}

export default async function HomePage() {
  const links = await prisma.inviteLink.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return <HomePageClient links={links as InviteLink[]} />;
}
