import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import prisma from "@/lib/prisma";
import { randomBytes } from "crypto";

export async function GET() {
  try {
    const userCount = await prisma.user.count();

    if (userCount > 0) {
      return NextResponse.json({ message: "Admin already exists" }, { status: 400 });
    }

    // Generate a random one-time password instead of hardcoding
    const tempPassword = randomBytes(12).toString("base64url");
    const hashedPassword = await hash(tempPassword, 12);

    await prisma.user.create({
      data: {
        username: "admin",
        password: hashedPassword,
      },
    });

    // Only return temp password on initial setup — user must change it immediately
    return NextResponse.json({
      message: "Admin user created. Change your password immediately after first login.",
      username: "admin",
      temporaryPassword: tempPassword,
    });
  } catch (error: unknown) {
    console.error("Setup failed:", error);
    return NextResponse.json({ error: "Setup failed" }, { status: 500 });
  }
}
