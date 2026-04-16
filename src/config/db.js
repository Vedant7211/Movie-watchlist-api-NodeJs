import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { configDotenv } from "dotenv";
configDotenv();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
 const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("DB connceted via prisma");
  } catch (error) {
    console.error(`Database connection error : ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    console.log("DB disconnceted via prisma");
  } catch (error) {
    console.error(`Database connection error : ${error.message}`);
    process.exit(1);
  }
};

export { disconnectDB, connectDB, prisma };
