import path from 'node:path'
import { defineConfig } from 'prisma/config'

try {
  process.loadEnvFile('.env')
} catch {
  // no .env (e.g. CI) — real env vars must be present
}

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  migrations: {
    path: path.join('prisma', 'migrations'),
    seed: 'node --env-file=.env prisma/seed.mjs',
  },
  // Direct (non-pooler) URL for DDL; the app runtime uses the pooled
  // DATABASE_URL via the PrismaPg adapter in src/lib/prisma.ts.
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
})
