import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("Password123", 10);

  await prisma.user.upsert({
    where: { email: "admin@company.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@company.com",
      passwordHash,
      role: "ADMIN",
    },
  });

  const itPic = await prisma.user.upsert({
    where: { email: "it.pic@company.com" },
    update: {},
    create: {
      name: "IT Support Lead",
      email: "it.pic@company.com",
      passwordHash,
      role: "PIC",
    },
  });

  const facilitiesPic = await prisma.user.upsert({
    where: { email: "facilities.pic@company.com" },
    update: {},
    create: {
      name: "Facilities Lead",
      email: "facilities.pic@company.com",
      passwordHash,
      role: "PIC",
    },
  });

  await prisma.user.upsert({
    where: { email: "requester@company.com" },
    update: {},
    create: {
      name: "Sample Requester",
      email: "requester@company.com",
      passwordHash,
      role: "REQUESTER",
    },
  });

  await prisma.category.upsert({
    where: { name: "IT Support" },
    update: { picId: itPic.id },
    create: { name: "IT Support", picId: itPic.id },
  });

  await prisma.category.upsert({
    where: { name: "Facilities" },
    update: { picId: facilitiesPic.id },
    create: { name: "Facilities", picId: facilitiesPic.id },
  });

  await prisma.category.upsert({
    where: { name: "HR" },
    update: {},
    create: { name: "HR" },
  });

  console.log("Seed complete. Default password for all accounts: Password123");
  console.log(`Admin: admin@company.com`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
