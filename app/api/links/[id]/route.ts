import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  const link = await prisma.inviteLink.findUnique({
    where: { id },
  });
  
  if (!link) {
    return NextResponse.json({ error: "Link not found" }, { status: 404 });
  }
  
  return NextResponse.json(link);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  
  const link = await prisma.inviteLink.update({
    where: { id },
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
  
  return NextResponse.json(link);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  await prisma.inviteLink.delete({
    where: { id },
  });
  
  return NextResponse.json({ message: "Link deleted successfully" });
}
