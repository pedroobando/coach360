import 'dotenv/config';
import { Client } from 'pg';

async function checkDatabase() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos\n');

    // Ver tablas existentes
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    console.log('📋 Tablas existentes:');
    if (tablesResult.rows.length === 0) {
      console.log('  (Ninguna - base de datos vacía)');
    } else {
      tablesResult.rows.forEach((row, i) => {
        console.log(`  ${i + 1}. ${row.table_name}`);
      });
    }

    // Ver enums existentes
    const enumsResult = await client.query(`
      SELECT typname 
      FROM pg_type 
      WHERE typtype = 'e' 
      AND typnamespace = 'public'::regnamespace
      ORDER BY typname;
    `);

    console.log('\n📋 Enums existentes:');
    if (enumsResult.rows.length === 0) {
      console.log('  (Ninguno)');
    } else {
      enumsResult.rows.forEach((row, i) => {
        console.log(`  ${i + 1}. ${row.typname}`);
      });
    }

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.end();
  }
}

checkDatabase();
