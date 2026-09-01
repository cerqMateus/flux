import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";
import WebSocket from "ws";

interface IPrismaGlobal {
  client?: PrismaClient | undefined;
}

const globalForPrisma = globalThis as typeof globalThis & IPrismaGlobal;

neonConfig.webSocketConstructor = WebSocket;

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is required to initialize Prisma Client");
  }

  return new PrismaClient({
    adapter: new PrismaNeon({ connectionString }),
  });
}

export function getPrismaClient(): PrismaClient {
  globalForPrisma.client ??= createPrismaClient();
  return globalForPrisma.client;
}

export async function disconnectPrismaClient(): Promise<void> {
  if (globalForPrisma.client) {
    await globalForPrisma.client.$disconnect();
    globalForPrisma.client = undefined;
  }
}
