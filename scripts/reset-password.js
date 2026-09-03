const { PrismaClient } = require("@prisma/client");
const { hash } = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const newPassword = process.argv[2] || "admin123";
  const username = process.argv[3] || "admin";

  try {
    const hashedPassword = await hash(newPassword, 12);

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      // Create user if not exists
      await prisma.user.create({
        data: {
          username,
          password: hashedPassword,
        },
      });
      console.log(`✅ yangi foydalanuvchi yaratildi: username: "${username}", password: "${newPassword}"`);
    } else {
      // Update existing user password
      await prisma.user.update({
        where: { username },
        data: { password: hashedPassword },
      });
      console.log(`✅ "${username}" foydalanuvchisining paroli yangilandi: "${newPassword}"`);
    }
  } catch (error) {
    console.error("❌ Xatolik yuz berdi:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
