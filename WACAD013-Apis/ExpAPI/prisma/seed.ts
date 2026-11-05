
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.userType.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: { name: "ADMIN" }
  });

  await prisma.userType.upsert({
    where: { name: "CLIENT" },
    update: {},
    create: { name: "CLIENT" }
  });

  const userTypes = await prisma.userType.findMany({
    orderBy: { id: "asc" }
  });

  console.log("Tipos de usuário cadastrados:");
  console.table(userTypes);
}

main()
  .catch((error) => {
    console.error("Erro ao cadastrar tipos de usuário:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
