import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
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
  
  await prisma.inviteLink.update({
    where: { id },
    data: {
      clickCount: link.clickCount + 1,
    },
  });
  
  return NextResponse.json({ success: true });
}
