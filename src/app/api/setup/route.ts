import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const userCount = await prisma.user.count();
    
    if (userCount > 0) {
      return NextResponse.json({ message: "Admin already exists" }, { status: 400 });
    }

    const hashedPassword = await hash("admin123", 12);
    
    await prisma.user.create({
      data: {
        username: "admin",
        password: hashedPassword,
      },
    });

    return NextResponse.json({ 
      message: "Admin user created successfully",
      username: "admin",
      password: "admin123" 
    });
  } catch (error: any) {
    return NextResponse.json({ 
      error: "Setup failed", 
      details: error.message,
      env: process.env.DATABASE_URL ? "DATABASE_URL is set" : "DATABASE_URL is missing"
    }, { status: 500 });
  }
}
