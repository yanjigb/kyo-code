import dotenv from 'dotenv';
import path from "path"
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

dotenv.config({
  path: path.resolve(
    import.meta.dirname, "../../.env"
  )
});

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./prisma/contract.prisma",
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
