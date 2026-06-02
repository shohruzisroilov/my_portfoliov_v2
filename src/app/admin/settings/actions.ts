"use server";

import { hash, compare } from "bcryptjs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";
import prisma from "@/lib/prisma";

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return { success: false, error: "Tizimga kirmagansiz" };
  }

  if (newPassword.length < 8) {
    return { success: false, error: "Yangi parol kamida 8 ta belgidan iborat bo'lishi kerak" };
  }

  const user = await prisma.user.findFirst();
  if (!user) {
    return { success: false, error: "Foydalanuvchi topilmadi" };
  }

  const isValid = await compare(currentPassword, user.password);
  if (!isValid) {
    return { success: false, error: "Joriy parol noto'g'ri" };
  }

  const hashed = await hash(newPassword, 12);
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashed },
  });

  return { success: true };
}
