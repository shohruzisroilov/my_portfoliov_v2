import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

const RETENTION_DAYS = 90;

export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json({ error: "CRON_SECRET not configured" }, { status: 503 });
  }

  const auth = req.headers.get("authorization");
  const tokenParam = req.nextUrl.searchParams.get("token");
  const provided = auth?.startsWith("Bearer ") ? auth.slice(7) : tokenParam;

  if (provided !== cronSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cutoff = new Date(Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000);

  try {
    const result = await prisma.pageView.deleteMany({
      where: { timestamp: { lt: cutoff } },
    });
    return NextResponse.json({
      ok: true,
      deleted: result.count,
      cutoff: cutoff.toISOString(),
      retentionDays: RETENTION_DAYS,
    });
  } catch (err) {
    console.error("cleanup failed:", err);
    return NextResponse.json({ error: "Cleanup failed" }, { status: 500 });
  }
}
