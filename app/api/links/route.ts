import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const links = await prisma.inviteLink.findMany({
    orderBy: { sortOrder: "asc" },
  });
  return NextResponse.json(links);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  const link = await prisma.inviteLink.create({
    data: {
      title: body.title,
      description: body.description,
      url: body.url,
      category: body.category,
      cover: body.cover || null,
      sortOrder: body.sortOrder || 0,
      isPublished: body.isPublished !== undefined ? body.isPublished : true,
    },
  });
  
  return NextResponse.json(link, { status: 201 });
}
