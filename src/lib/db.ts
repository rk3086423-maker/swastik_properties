/**
 * Prisma client — optional. App API routes use FastAPI + Postgres; keep this for
 * `npx prisma db push` / `db seed` against SQLite if you use the Prisma workflow locally.
 */
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db