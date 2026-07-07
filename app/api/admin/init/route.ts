import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST() {
  const hashedPassword = await bcrypt.hash("admin123", 10);
  
  try {
    await prisma.admin.upsert({
      where: { username: "admin" },
      update: {},
      create: {
        username: "admin",
        password: hashedPassword,
      },
    });
    
    return NextResponse.json({ message: "Admin user created successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create admin user" },
      { status: 500 }
    );
  }
}
