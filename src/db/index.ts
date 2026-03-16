// import 'dotenv/config';
// import { drizzle } from "drizzle-orm/libsql";
import { drizzle } from 'drizzle-orm/node-postgres';
// import { createClient } from "@libsql/client";

import { dbSchema } from '@/db/schema/index';

// Conexión a la base de datos PostgreSQL
const connection = {
  connectionString: process.env.DATABASE_URL || process.env.DB_FILE_NAME!,
  ssl: false,
};

export const db = drizzle({
  connection,
  schema: dbSchema,
});

// Función para obtener instancia de la base de datos
export const getDb = async () => {
  return drizzle({
    connection,
    schema: dbSchema,
  });
};

export * from 'drizzle-orm';
export * from './schema';
