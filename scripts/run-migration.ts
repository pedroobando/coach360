import 'dotenv/config';
import { Client } from 'pg';
import { readFileSync } from 'fs';
import { join } from 'path';

async function runMigration() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos');

    const sql = readFileSync(
      join(process.cwd(), 'drizzle', '0001_marketplace_setup.sql'),
      'utf-8'
    );

    console.log('🚀 Ejecutando migración...');
    await client.query(sql);
    console.log('✅ Migración completada exitosamente');
  } catch (error) {
    console.error('❌ Error en la migración:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();
