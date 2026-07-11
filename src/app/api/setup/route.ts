import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import prisma from "@/lib/prisma";
import { randomBytes } from "crypto";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const setupToken = process.env.SETUP_TOKEN;
    if (!setupToken) {
      return NextResponse.json(
        { error: "Setup disabled — set SETUP_TOKEN env to enable" },
        { status: 403 }
      );
    }
    const provided = req.nextUrl.searchParams.get("token");
    if (provided !== setupToken) {
      return NextResponse.json({ error: "Invalid setup token" }, { status: 403 });
    }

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
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: "Setup failed", detail: message }, { status: 500 });
  }
}
