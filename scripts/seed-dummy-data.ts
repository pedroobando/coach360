import 'dotenv/config';
import { Client } from 'pg';

async function seedDummyData() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('✅ Conectado a la base de datos\n');

    // 1. Obtener ID de Venezuela
    const venezuelaResult = await client.query(
      'SELECT id FROM countries WHERE code = $1',
      ['VE']
    );
    
    if (venezuelaResult.rows.length === 0) {
      console.log('❌ No se encontró Venezuela en la base de datos');
      return;
    }
    
    const venezuelaId = venezuelaResult.rows[0].id;
    console.log('🌍 País: Venezuela (ID:', venezuelaId + ')');

    // 2. Obtener bancos de Venezuela
    const banksResult = await client.query(
      'SELECT id, name FROM banks WHERE country_id = $1',
      [venezuelaId]
    );
    
    console.log('🏦 Bancos encontrados:', banksResult.rows.length);

    // 3. Crear cuentas bancarias de prueba
    const dummyAccounts = [
      {
        bank_name: 'Banesco',
        account_number: '01340123456789012345',
        account_type: 'ahorros',
        holder: 'Coach360 Platform',
        holder_id: 'J-12345678-9',
        email: 'pagos@coach360.com',
        phone: '+58-424-1234567',
        instructions: 'Depositar en cuenta de ahorros Banesco. Enviar comprobante con número de referencia completo.',
        is_default: true,
      },
      {
        bank_name: 'Mercantil',
        account_number: '01051234567890123456',
        account_type: 'corriente',
        holder: 'Coach360 Platform',
        holder_id: 'J-12345678-9',
        email: 'pagos@coach360.com',
        phone: '+58-424-1234567',
        instructions: 'Transferencia o depósito en cuenta corriente Mercantil.',
        is_default: false,
      },
      {
        bank_name: 'Banco de Venezuela',
        account_number: '01029876543210987654',
        account_type: 'ahorros',
        holder: 'Coach360 Platform',
        holder_id: 'J-12345678-9',
        email: 'pagos@coach360.com',
        phone: '+58-424-1234567',
        instructions: 'Deposito en cuenta de ahorros Banco de Venezuela.',
        is_default: false,
      },
    ];

    console.log('\n💳 Creando cuentas bancarias de prueba...\n');

    let accountsCreated = 0;
    for (const account of dummyAccounts) {
      // Buscar el banco
      const bankResult = await client.query(
        'SELECT id FROM banks WHERE name = $1 AND country_id = $2',
        [account.bank_name, venezuelaId]
      );

      if (bankResult.rows.length === 0) {
        console.log(`  ⚠️  Banco ${account.bank_name} no encontrado, omitiendo...`);
        continue;
      }

      const bankId = bankResult.rows[0].id;

      // Verificar si ya existe la cuenta
      const existingAccount = await client.query(
        'SELECT id FROM bank_accounts WHERE bank_id = $1 AND account_number = $2',
        [bankId, account.account_number]
      );

      if (existingAccount.rows.length > 0) {
        console.log(`  ⚠️  Cuenta ${account.bank_name} ya existe`);
        accountsCreated++;
        continue;
      }

      // Insertar cuenta
      await client.query(
        `INSERT INTO bank_accounts (
          bank_id, account_number, account_type, account_holder, 
          holder_id, holder_id_type, email, phone, instructions, 
          is_default, is_active, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, true, NOW(), NOW())`,
        [
          bankId,
          account.account_number,
          account.account_type,
          account.holder,
          account.holder_id,
          'J', // Tipo de identificación: Jurídica
          account.email,
          account.phone,
          account.instructions,
          account.is_default,
        ]
      );

      console.log(`  ✅ Cuenta ${account.bank_name} creada`);
      console.log(`     Tipo: ${account.account_type}`);
      console.log(`     Número: ${account.account_number}`);
      console.log(`     Titular: ${account.holder}`);
      console.log(`     Por defecto: ${account.is_default ? 'Sí' : 'No'}`);
      console.log();
      accountsCreated++;
    }

    console.log(`✅ Seed de datos bancarios completado`);
    console.log(`   Cuentas creadas/configuradas: ${accountsCreated}/3`);
    console.log('\n🏦 Cuentas disponibles:');
    console.log('   1. Banesco - Cuenta de Ahorros (Por defecto)');
    console.log('   2. Mercantil - Cuenta Corriente');
    console.log('   3. Banco de Venezuela - Cuenta de Ahorros');
    console.log('\n💡 Todas las cuentas están activas y listas para recibir pagos');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.end();
  }
}

seedDummyData();
