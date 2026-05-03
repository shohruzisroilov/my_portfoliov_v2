import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ count: 0 }, { status: 401 });

  const count = await prisma.contactMessage.count({ where: { read: false } });
  return NextResponse.json({ count });
}
