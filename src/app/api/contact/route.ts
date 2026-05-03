import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

const UZ_PHONE_RE = /^(\+998|998)?[\s-]?(90|91|93|94|95|97|98|99|33|71|77|78|88)[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;

const ContactSchema = z.object({
  name: z.string().min(1, "Name required").max(100),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(UZ_PHONE_RE, "Invalid phone number format")
    .optional()
    .or(z.literal("")),
  telegram: z
    .string()
    .regex(/^@?[a-zA-Z0-9_]{5,32}$/, "Invalid Telegram username")
    .optional()
    .or(z.literal("")),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = ContactSchema.parse(body);

    await prisma.contactMessage.create({
      data: {
        name: validated.name,
        email: validated.email,
        phone: validated.phone || null,
        telegram: validated.telegram || null,
        message: validated.message,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstIssue = error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message ?? "Invalid input" },
        { status: 400 }
      );
    }
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
